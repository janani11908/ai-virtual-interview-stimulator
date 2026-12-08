from app.models.question import Question


def test_question_retrieval_and_category_filter(client, db):
    db.add_all([
        Question(category="HR", question_text="Tell me about yourself.", expected_keywords=["experience"], difficulty="easy"),
        Question(category="Technical", question_text="What is Python?", expected_keywords=["python"], difficulty="easy"),
    ])
    db.commit()

    all_questions = client.get("/api/questions")
    assert all_questions.status_code == 200
    assert len(all_questions.json()) == 2

    hr_questions = client.get("/api/questions/category/hr")
    assert hr_questions.status_code == 200
    assert len(hr_questions.json()) == 1

    missing = client.get("/api/questions/9999")
    assert missing.status_code == 404
