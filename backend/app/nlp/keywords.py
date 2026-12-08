from collections import defaultdict

from app.nlp.preprocess import preprocess_text, tokenize_words

SYNONYMS: dict[str, set[str]] = {
    "api": {"api", "interface", "endpoint", "rest"},
    "database": {"database", "db", "datastore", "storage"},
    "sql": {"sql", "query", "structured query language"},
    "python": {"python", "py"},
    "variable": {"variable", "variables", "value"},
    "function": {"function", "functions", "method", "procedure"},
    "class": {"class", "object", "type"},
    "inheritance": {"inheritance", "inherit", "reuse"},
    "authentication": {"authentication", "auth", "login", "identity"},
    "security": {"security", "secure", "protection"},
}


def normalize_keywords(expected_keywords: list[str] | dict | None) -> list[str]:
    if isinstance(expected_keywords, dict):
        values = expected_keywords.get("keywords", [])
    else:
        values = expected_keywords or []
    if not isinstance(values, list):
        return []

    normalized: list[str] = []
    for value in values:
        if not isinstance(value, str):
            continue
        keyword = " ".join(preprocess_text(value).split())
        if keyword and keyword not in normalized:
            normalized.append(keyword)
    return normalized


def find_keyword_matches(answer: str | None, expected_keywords: list[str] | dict | None) -> tuple[list[str], list[str]]:
    answer_words = set(tokenize_words(answer))
    normalized_answer = preprocess_text(answer)
    matched: list[str] = []
    missing: list[str] = []

    for keyword in normalize_keywords(expected_keywords):
        keyword_terms = set(preprocess_text(keyword).split())
        accepted_terms = set()
        for term in keyword_terms:
            accepted_terms.add(term)
            accepted_terms.update(SYNONYMS.get(term, {term}))

        is_match = bool(
            keyword in normalized_answer
            or keyword_terms.intersection(answer_words)
            or accepted_terms.intersection(answer_words)
        )
        (matched if is_match else missing).append(keyword)

    return matched, missing
