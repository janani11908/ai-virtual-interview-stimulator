from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database.dependencies import get_db_session
from app.models.question import Question
from app.schemas.question_schema import QuestionResponse

router = APIRouter(prefix="/api/questions", tags=["questions"])


@router.get("", response_model=list[QuestionResponse])
def list_questions(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db_session),
):
    return db.scalars(select(Question).order_by(Question.id).offset(skip).limit(limit)).all()


@router.get("/category/{category}", response_model=list[QuestionResponse])
def questions_by_category(
    category: str,
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db_session),
):
    questions = db.scalars(
        select(Question)
        .where(Question.category.ilike(category))
        .order_by(Question.id)
        .offset(skip)
        .limit(limit)
    ).all()
    return questions


@router.get("/{question_id}", response_model=QuestionResponse)
def get_question(question_id: int, db: Session = Depends(get_db_session)):
    question = db.get(Question, question_id)
    if question is None:
        raise HTTPException(status_code=404, detail="Question not found")
    return question
