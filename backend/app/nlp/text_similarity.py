from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

from app.nlp.preprocess import preprocess_text


def calculate_similarity(answer: str | None, reference_answer: str | None) -> float:
    answer_clean = preprocess_text(answer)
    reference_clean = preprocess_text(reference_answer)
    if not answer_clean or not reference_clean:
        return 0.0

    try:
        vectorizer = TfidfVectorizer(stop_words="english")
        vectors = vectorizer.fit_transform([answer_clean, reference_clean])
        if vectors.shape[1] == 0:
            return 0.0
        score = float(cosine_similarity(vectors[0], vectors[1])[0][0])
        return round(max(0.0, min(1.0, score)), 4)
    except ValueError:
        return 0.0
