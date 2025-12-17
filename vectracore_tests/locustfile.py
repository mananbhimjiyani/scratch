from locust import HttpUser, task, between

class TelematicsUser(HttpUser):
    wait_time = between(1, 2)

    @task
    def ingest_telematics(self):
        json_data = {
            "vehicle_id": "HERO1",
            "timestamp": "2025-01-01T12:00:00Z",
            "telematics": {"brakes": {"pad_wear": 50}}
        }
        self.client.post("/api/v1/telematics/ingest", json=json_data)

    @task(3)
    def check_prediction(self):
        self.client.get("/api/v1/predictions/vehicle/HERO1")
