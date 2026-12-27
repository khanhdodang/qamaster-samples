import json

request = {
    "id": "req-1",
    "status": 401,
    "token": "fake-secret",
    "email": "private@example.test",
}
evidence = {key: request[key] for key in ("id", "status")}
assert evidence == {"id": "req-1", "status": 401}
assert "fake-secret" not in json.dumps(evidence)
print("PASS 903")
