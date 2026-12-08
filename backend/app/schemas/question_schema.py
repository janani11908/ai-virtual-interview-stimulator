from datetime import datetime
from typing import Any

from pydantic import BaseModel, Field


class QuestionResponse(BaseModel):
    id: int
    category: str
    question_text: str
    expected_keywords: list[str] | dict[str, Any]
    difficulty: str
    created_at: datetime

    model_config = {"from_attributes": True}
