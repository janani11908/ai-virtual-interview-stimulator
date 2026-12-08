import re
import string
from typing import Iterable

from nltk.corpus import stopwords

try:
    ENGLISH_STOPWORDS = set(stopwords.words("english"))
except LookupError:
    ENGLISH_STOPWORDS = {
        "a", "an", "and", "are", "as", "at", "be", "but", "by", "for", "from",
        "has", "he", "in", "is", "it", "its", "of", "on", "or", "that", "the",
        "to", "was", "were", "will", "with",
    }


def preprocess_text(text: str | None) -> str:
    if not isinstance(text, str):
        return ""
    normalized = text.lower().replace("_", " ")
    normalized = re.sub(r"[^a-z0-9\s]", " ", normalized)
    normalized = " ".join(normalized.split())
    return normalized


def tokenize_words(text: str | None) -> list[str]:
    normalized = preprocess_text(text)
    if not normalized:
        return []
    return [
        token
        for token in normalized.split()
        if not translated_punctuation(token) and token not in ENGLISH_STOPWORDS
    ]


def translated_punctuation(value: str) -> bool:
    return not value or all(character in string.punctuation for character in value)
