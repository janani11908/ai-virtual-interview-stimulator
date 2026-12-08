import re


def tokenize_sentences(text: str | None) -> list[str]:
    if not isinstance(text, str):
        return []
    sentences = re.split(r"[.!?\n]+", text)
    return [sentence.strip() for sentence in sentences if sentence.strip()]


def tokenize_words(text: str | None) -> list[str]:
    if not isinstance(text, str):
        return []
    return re.findall(r"[a-zA-Z0-9]+", text.lower())
