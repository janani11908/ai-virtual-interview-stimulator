from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.database.dependencies import get_db_session
from app.models.answer import Answer
from app.models.interview import Interview
from app.models.user import User
from app.schemas.answer_schema import AnswerResponse, AnswerSubmit
from app.schemas.interview_schema import InterviewResponse, InterviewStart
from app.schemas.result_schema import ResultResponse
from app.services.auth_service import get_current_user
from app.services.interview_service import complete_interview, submit_answer

router = APIRouter(prefix="/api/interviews", tags=["interviews"])


@router.post("/start", response_model=InterviewResponse, status_code=201)
def start_interview(
    payload: InterviewStart,
    db: Session = Depends(get_db_session),
    current_user: User = Depends(get_current_user),
):
    interview = Interview(
        user_id=current_user.id,
        category=payload.category.strip(),
        interview_mode=payload.interview_mode,
        status="in_progress",
    )
    db.add(interview)
    db.commit()
    db.refresh(interview)
    return interview


@router.get("", response_model=list[InterviewResponse])
def list_interviews(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db_session),
    current_user: User = Depends(get_current_user),
):
    return (
        db.query(Interview)
        .filter(Interview.user_id == current_user.id)
        .order_by(Interview.started_at.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )


@router.get("/{interview_id}", response_model=InterviewResponse)
def get_interview(
    interview_id: int,
    db: Session = Depends(get_db_session),
    current_user: User = Depends(get_current_user),
):
    interview = db.get(Interview, interview_id)
    if interview is None:
        raise HTTPException(status_code=404, detail="Interview not found")
    if interview.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Access denied")
    return interview


@router.post("/{interview_id}/answer", response_model=AnswerResponse)
def add_answer(
    interview_id: int,
    payload: AnswerSubmit,
    db: Session = Depends(get_db_session),
    current_user: User = Depends(get_current_user),
):
    interview = db.get(Interview, interview_id)
    if interview is None:
        raise HTTPException(status_code=404, detail="Interview not found")
    if interview.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Access denied")
    return submit_answer(db, interview, payload.question_id, payload.answer_text)


@router.post("/{interview_id}/complete", response_model=ResultResponse)
def complete(
    interview_id: int,
    db: Session = Depends(get_db_session),
    current_user: User = Depends(get_current_user),
):
    interview = db.get(Interview, interview_id)
    if interview is None:
        raise HTTPException(status_code=404, detail="Interview not found")
    if interview.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Access denied")
    return complete_interview(db, interview)
