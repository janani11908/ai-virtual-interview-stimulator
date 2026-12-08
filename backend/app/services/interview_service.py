from datetime import datetime, timezone

from fastapi import HTTPException
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.models.answer import Answer
from app.models.interview import Interview
from app.models.question import Question
from app.models.result import Result
from app.nlp.evaluator import evaluate_answer


def submit_answer(db: Session, interview: Interview, question_id: int, answer_text: str) -> Answer:
    if interview.status != "in_progress":
        raise HTTPException(status_code=409, detail="Interview is already completed")

    question = db.get(Question, question_id)
    if question is None:
        raise HTTPException(status_code=404, detail="Question not found")
    if question.category.lower() != interview.category.lower():
        raise HTTPException(status_code=400, detail="Question does not belong to this interview category")

    existing = db.query(Answer).filter(
        Answer.interview_id == interview.id,
        Answer.question_id == question_id,
    ).first()
    if existing is not None:
        raise HTTPException(status_code=409, detail="This question has already been answered")

    evaluation = evaluate_answer(
        answer_text,
        question.expected_keywords,
        reference_answer=None,
    )
    answer = Answer(
        interview_id=interview.id,
        question_id=question.id,
        answer_text=answer_text,
        matched_keywords=evaluation["matched_keywords"],
        missing_keywords=evaluation["missing_keywords"],
        keyword_coverage_score=evaluation["keyword_coverage_score"],
        similarity_score=evaluation["similarity_score"],
        feedback=evaluation["feedback"],
    )
    db.add(answer)
    db.commit()
    db.refresh(answer)
    return answer


def complete_interview(db: Session, interview: Interview) -> Result:
    if interview.status == "completed":
        raise HTTPException(status_code=409, detail="Interview is already completed")

    answers = db.query(Answer).filter(Answer.interview_id == interview.id).all()
    if not answers:
        raise HTTPException(status_code=400, detail="At least one answer is required")

    total_score = round(sum(answer.keyword_coverage_score for answer in answers), 2)
    average_score = round(total_score / len(answers), 2)
    if average_score >= 75:
        summary = "Strong interview performance. Keep practicing to maintain your consistency."
    elif average_score >= 40:
        summary = "Moderate interview performance. Review missing concepts and provide more examples."
    else:
        summary = "The interview needs improvement. Review the core concepts and retry."

    result = Result(
        interview_id=interview.id,
        user_id=interview.user_id,
        total_score=total_score,
        average_score=average_score,
        summary=summary,
    )
    interview.status = "completed"
    interview.completed_at = datetime.now(timezone.utc)
    db.add(result)
    db.commit()
    db.refresh(result)
    return result
