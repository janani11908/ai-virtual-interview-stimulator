from datetime import datetime

from pydantic import BaseModel, Field


class InterviewStart(BaseModel):
    category: str = Field(min_length=2, max_length=50)
    interview_mode: str = Field(pattern="^(text|voice)$")


class InterviewResponse(BaseModel):
    id: int
    user_id: int
    category: str
    interview_mode: str
    started_at: datetime
    completed_at: datetime | None
    status: str

    model_config = {"from_attributes": True}
