from app.models.question import Question


def test_start_answer_complete_and_authorization(client, auth_headers, db):
    question = Question(
        category="Technical",
        question_text="Explain a Python function.",
        expected_keywords=["function", "parameters", "return"],
        difficulty="easy",
    )
    db.add(question)
    db.commit()

    started = client.post(
        "/api/interviews/start",
        headers=auth_headers,
        json={"category": "Technical", "interview_mode": "text"},
    )
    assert started.status_code == 201
    interview_id = started.json()["id"]

    answered = client.post(
        f"/api/interviews/{interview_id}/answer",
        headers=auth_headers,
        json={"question_id": question.id, "answer_text": "A function accepts parameters and returns a value."},
    )
    assert answered.status_code == 200

    repeated = client.post(
        f"/api/interviews/{interview_id}/answer",
        headers=auth_headers,
        json={"question_id": question.id, "answer_text": "Try again"},
    )
    assert repeated.status_code == 409

    completed = client.post(
        f"/api/interviews/{interview_id}/complete",
        headers=auth_headers,
    )
    assert completed.status_code == 200
    assert completed.json()["average_score"] >= 0

    repeated_complete = client.post(
        f"/api/interviews/{interview_id}/complete",
        headers=auth_headers,
    )
    assert repeated_complete.status_code == 409
