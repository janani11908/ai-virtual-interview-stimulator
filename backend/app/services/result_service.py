from sqlalchemy.orm import Session

from app.models.result import Result


def get_result(db: Session, result_id: int) -> Result | None:
    return db.get(Result, result_id)


def get_user_results(db: Session, user_id: int, skip: int = 0, limit: int = 20) -> list[Result]:
    return (
        db.query(Result)
        .filter(Result.user_id == user_id)
        .order_by(Result.created_at.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )
