from datetime import datetime

from pydantic import BaseModel


class ResultResponse(BaseModel):
    id: int
    interview_id: int
    user_id: int
    total_score: float
    average_score: float
    summary: str
    created_at: datetime

    model_config = {"from_attributes": True}
