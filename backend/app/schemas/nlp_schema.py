from pydantic import BaseModel, Field


class PreprocessRequest(BaseModel):
    text: str = Field(max_length=10000)


class PreprocessResponse(BaseModel):
    original_text: str
    preprocessed_text: str
    words: list[str]


class EvaluateRequest(BaseModel):
    answer: str = Field(max_length=10000)
    expected_keywords: list[str]
    reference_answer: str | None = Field(default=None, max_length=10000)


class EvaluateResponse(BaseModel):
    keyword_coverage_score: float
    similarity_score: float
    matched_keywords: list[str]
    missing_keywords: list[str]
    feedback: str
    evaluation_summary: str
