import pytest
from agents import diagnostic_node
import json

def test_diagnostic_agent_brake_failure_detection():
    # Mock state
    state = {
        "vehicle_telemetry": {"brakes": {"pad_wear": 65}},
        "path": []
    }
    
    # Run node
    result = diagnostic_node(state)
    
    # Assertions
    prediction = result['prediction']
    assert prediction['failure_probability'] > 0.80
    assert prediction['confidence_score'] > 0.90
    assert 'Brake System' in prediction['component']
    assert 'diagnostic' in result['path']
