from app.nlp.feedback import generate_feedback
from app.nlp.keywords import find_keyword_matches
from app.nlp.text_similarity import calculate_similarity


def evaluate_answer(
    answer: str | None,
    expected_keywords: list[str] | dict | None,
    reference_answer: str | None = None,
) -> dict:
    if not isinstance(answer, str) or not answer.strip():
        matched: list[str] = []
        missing = expected_keywords or []
        if isinstance(missing, dict):
            missing = missing.get("keywords", [])
        missing = [item for item in missing if isinstance(item, str)]
        coverage = 0.0
        similarity = calculate_similarity(answer, reference_answer)
        feedback, summary = generate_feedback(coverage, matched, missing, similarity)
        return {
            "keyword_coverage_score": coverage,
            "similarity_score": similarity,
            "matched_keywords": matched,
            "missing_keywords": missing,
            "feedback": feedback,
            "evaluation_summary": summary,
        }

    matched, missing = find_keyword_matches(answer, expected_keywords)
    total = len(matched) + len(missing)
    coverage = round((len(matched) / total * 100.0), 2) if total else 0.0
    similarity = calculate_similarity(answer, reference_answer)
    feedback, summary = generate_feedback(coverage, matched, missing, similarity)

    return {
        "keyword_coverage_score": coverage,
        "similarity_score": similarity,
        "matched_keywords": matched,
        "missing_keywords": missing,
        "feedback": feedback,
        "evaluation_summary": summary,
    }
