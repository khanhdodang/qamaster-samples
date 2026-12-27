"""Pure synthetic data assertions; no provider or Locust required."""


def health_ready(status, payload):
    return (
        status == 200 and isinstance(payload, dict) and payload.get("status") == "ready"
    )


def products_ready(status, payload):
    if status != 200 or not isinstance(payload, list) or len(payload) != 3:
        return False
    if not all(
        isinstance(item, dict)
        and isinstance(item.get("id"), str)
        and isinstance(item.get("name"), str)
        and item["name"].strip()
        for item in payload
    ):
        return False
    return {item["id"] for item in payload} == {"1", "2", "3"}
