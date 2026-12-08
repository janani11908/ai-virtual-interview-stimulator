from app.models.question import Question


def test_result_creation_and_user_authorization(client, auth_headers, db):
    question = Question(
        category="HR",
        question_text="Tell me about yourself.",
        expected_keywords=["experience", "skills"],
        difficulty="easy",
    )
    db.add(question)
    db.commit()

    interview = client.post(
        "/api/interviews/start",
        headers=auth_headers,
        json={"category": "HR", "interview_mode": "text"},
    )
    interview_id = interview.json()["id"]
    client.post(
        f"/api/interviews/{interview_id}/answer",
        headers=auth_headers,
        json={"question_id": question.id, "answer_text": "My experience and skills match this role."},
    )
    completed = client.post(f"/api/interviews/{interview_id}/complete", headers=auth_headers)
    assert completed.status_code == 200

    result_id = completed.json()["id"]
    result = client.get(f"/api/results/{result_id}", headers=auth_headers)
    assert result.status_code == 200
    assert result.json()["interview_id"] == interview_id
