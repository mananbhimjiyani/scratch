import pytest
from agents import engagement_node, AgentState
from unittest.mock import patch, MagicMock

def test_engagement_message_generation():
    state = {
         "prediction": {
             "component": "Brake System",
             "failure_probability": 0.85
         },
         "path": []
    }
    
    # Since prompt uses OpenAI, our tool is mocked in tools.py inside agents module
    # or we can patch the tool.invoke
    
    result = engagement_node(state)
    
    assert "engagement_message" in result
    assert "Brake System" in result["engagement_message"]
