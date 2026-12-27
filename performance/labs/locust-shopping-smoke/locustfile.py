from locust import HttpUser, task, between
from locust.exception import StopUser
from checks import health_ready, products_ready

LOOPBACK = "http://127.0.0.1:3000"


class Shopper(HttpUser):
    host = LOOPBACK
    wait_time = between(1, 2)

    def on_start(self):
        # A CLI override cannot redirect this educational exercise to another host.
        if self.host.rstrip("/") != LOOPBACK:
            self.environment.process_exit_code = 2
            raise StopUser()

    def checked_get(self, path, name, predicate):
        with self.client.get(
            path, name=name, catch_response=True, timeout=2, allow_redirects=False
        ) as response:
            try:
                if not predicate(response.status_code, response.json()):
                    response.failure("Unexpected synthetic response")
            except (ValueError, TypeError):
                response.failure("Expected valid JSON")

    @task(1)
    def health(self):
        self.checked_get("/health", "GET health", health_ready)

    @task(3)
    def products(self):
        self.checked_get("/products", "GET products", products_ready)
