from fastapi import APIRouter

from app.nlp.evaluator import evaluate_answer
from app.nlp.preprocess import preprocess_text, tokenize_words
from app.schemas.nlp_schema import (
    EvaluateRequest,
    EvaluateResponse,
    PreprocessRequest,
    PreprocessResponse,
)

router = APIRouter(prefix="/api/nlp", tags=["nlp"])


@router.post("/preprocess", response_model=PreprocessResponse)
def preprocess(payload: PreprocessRequest):
    return PreprocessResponse(
        original_text=payload.text,
        preprocessed_text=preprocess_text(payload.text),
        words=tokenize_words(payload.text),
    )


@router.post("/evaluate", response_model=EvaluateResponse)
def evaluate(payload: EvaluateRequest):
    return EvaluateResponse(
        **evaluate_answer(
            payload.answer,
            payload.expected_keywords,
            payload.reference_answer,
        )
    )
