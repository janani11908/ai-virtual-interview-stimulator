from app.nlp.evaluator import evaluate_answer
from app.nlp.preprocess import preprocess_text, tokenize_words
from app.nlp.text_similarity import calculate_similarity


def test_preprocessing_and_tokenization():
    assert preprocess_text("  Hello, Python!!!  ") == "hello python"
    assert "hello" in tokenize_words("Hello, the world")


def test_keyword_evaluation():
    result = evaluate_answer(
        "Python functions help reuse code.",
        ["python", "functions", "loops"],
    )
    assert result["keyword_coverage_score"] == 66.67
    assert "python" in result["matched_keywords"]
    assert "loops" in result["missing_keywords"]


def test_empty_answer_and_similarity():
    empty = evaluate_answer("", ["python", "function"])
    assert empty["keyword_coverage_score"] == 0.0
    assert empty["missing_keywords"] == ["python", "function"]
    assert calculate_similarity("", "Python functions") == 0.0
