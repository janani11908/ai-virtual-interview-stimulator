from datetime import datetime

from pydantic import BaseModel, Field


class AnswerSubmit(BaseModel):
    question_id: int = Field(gt=0)
    answer_text: str = Field(min_length=1, max_length=10000)


class AnswerResponse(BaseModel):
    id: int
    interview_id: int
    question_id: int
    answer_text: str
    matched_keywords: list[str]
    missing_keywords: list[str]
    keyword_coverage_score: float
    similarity_score: float | None
    feedback: str
    created_at: datetime

    model_config = {"from_attributes": True}
