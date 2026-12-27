import json
import random
from pathlib import Path
from locust import HttpUser, task, constant, LoadTestShape
from locust.exception import StopUser
import os

MIX = json.loads(Path(__file__).with_name("workload.json").read_text())
TARGET = "http://127.0.0.1:3001"


class Shopper(HttpUser):
    host = TARGET
    wait_time = constant(3)

    def on_start(self):
        if self.host.rstrip("/") != TARGET:
            self.environment.process_exit_code = 2
            raise StopUser()

    @task
    def transaction(self):
        row = random.choices(MIX, weights=[r["weight"] for r in MIX], k=1)[0]
        with self.client.get(
            "/" + row["name"],
            name=row["name"],
            catch_response=True,
            allow_redirects=False,
            timeout=3,
        ) as response:
            try:
                if (
                    response.status_code != 200
                    or response.json().get("transaction") != row["name"]
                    or response.json().get("synthetic") is not True
                ):
                    response.failure("Unexpected synthetic transaction")
            except (ValueError, AttributeError):
                response.failure("Invalid JSON")


class CapstoneShape(LoadTestShape):
    def tick(self):
        t = self.get_run_time()
        if os.getenv("CAPSTONE_FULL") != "AUTHORIZED_LOCAL":
            return (5, 1) if t < 20 else None
        if t < 300:
            return (max(1, int(t * 1000 / 300)), 4)
        if t < 1500:
            return (1000, 4)
        if t < 1620:
            return (max(0, int((1620 - t) * 1000 / 120)), 9)
        return None
