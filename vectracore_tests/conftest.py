import sys
import os
import pytest
from unittest.mock import MagicMock

# Add modules to path
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '../vectracore_agents')))
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '../vectracore_backend')))
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '../vectracore_voice')))

@pytest.fixture
def mock_telematics_data():
    return {
        "vehicle_id": "HERO1",
        "telematics": {"brakes": {"pad_wear": 65}}
    }
