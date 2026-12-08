from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.dependencies import get_db_session
from app.models.result import Result
from app.models.user import User
from app.schemas.result_schema import ResultResponse
from app.services.auth_service import get_current_user
from app.services.result_service import get_result, get_user_results

router = APIRouter(prefix="/api/results", tags=["results"])


@router.get("/{result_id}", response_model=ResultResponse)
def result_by_id(
    result_id: int,
    db: Session = Depends(get_db_session),
    current_user: User = Depends(get_current_user),
):
    result = get_result(db, result_id)
    if result is None:
        raise HTTPException(status_code=404, detail="Result not found")
    if result.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Access denied")
    return result


@router.get("/user/{user_id}", response_model=list[ResultResponse])
def results_by_user(
    user_id: int,
    skip: int = 0,
    limit: int = 20,
    db: Session = Depends(get_db_session),
    current_user: User = Depends(get_current_user),
):
    if user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Access denied")
    return get_user_results(db, user_id, skip=skip, limit=min(limit, 100))
