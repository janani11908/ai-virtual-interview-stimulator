def test_register_login_and_me(client):
    register = client.post(
        "/api/auth/register",
        json={"name": "Jane Doe", "email": "jane@example.com", "password": "password123"},
    )
    assert register.status_code == 201
    assert "password_hash" not in register.json()

    duplicate = client.post(
        "/api/auth/register",
        json={"name": "Jane Doe", "email": "jane@example.com", "password": "password123"},
    )
    assert duplicate.status_code == 409

    login = client.post(
        "/api/auth/login",
        json={"email": "jane@example.com", "password": "wrong-password"},
    )
    assert login.status_code == 401

    valid_login = client.post(
        "/api/auth/login",
        json={"email": "jane@example.com", "password": "password123"},
    )
    headers = {"Authorization": f"Bearer {valid_login.json()['access_token']}"}
    me = client.get("/api/auth/me", headers=headers)
    assert me.status_code == 200
    assert me.json()["email"] == "jane@example.com"
