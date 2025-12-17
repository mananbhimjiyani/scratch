import pandas as pd
from datetime import datetime
from typing import List, Dict

class DailyServiceNoteIngestor:
    def __init__(self):
        print("Ingestor initialized")

    def load_notes(self, file_path: str) -> List[Dict]:
        """
        Loads service notes from a source (CSV/JSON/DB).
        For demo, we generate mock data.
        """
        print(f"Loading notes from {file_path}")
        
        # Mock Data
        mock_data = [
            {"center_id": "HC-001", "date": "2025-12-17", "vehicle_id": "V1", "note": "Customer reported brake noise in city traffic. Replaced pads."},
            {"center_id": "HC-001", "date": "2025-12-17", "vehicle_id": "V2", "note": "Coolant leaking near radiator cap. Monsoon season effect?"},
            {"center_id": "HC-002", "date": "2025-12-17", "vehicle_id": "V3", "note": "Battery draining fast. Frequent city starts."},
             {"center_id": "HC-001", "date": "2025-12-17", "vehicle_id": "V4", "note": "Brake wear high for 8K miles."}
        ]
        
        return mock_data
