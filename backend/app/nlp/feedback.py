def generate_feedback(
    keyword_coverage_score: float,
    matched_keywords: list[str],
    missing_keywords: list[str],
    similarity_score: float | None = None,
) -> tuple[str, str]:
    if keyword_coverage_score >= 75:
        feedback = "Good answer. You covered most of the expected concepts."
        summary = "Good concept coverage with some missing points."
    elif keyword_coverage_score >= 40:
        feedback = "Your answer covers some important concepts. Try explaining the missing points."
        summary = "Moderate concept coverage."
    else:
        feedback = "Your answer needs improvement. Review the main concepts related to this question."
        summary = "Low concept coverage."

    if missing_keywords:
        feedback = f"{feedback} Missing concepts: {', '.join(missing_keywords)}."
    if similarity_score is not None and similarity_score >= 0.75:
        summary = f"{summary} The wording is also highly similar to the reference."

    return feedback, summary
