import json
from typing import TypedDict, Annotated, List, Dict, Any
from langgraph.graph import StateGraph, END
from tools import (
    diagnostic_tool, 
    generate_engagement_message, 
    check_availability_and_book, 
    manufacturing_insights_tool
)

# --- State Definition ---

class AgentState(TypedDict):
    vehicle_telemetry: Dict[str, Any]
    prediction: Dict[str, Any]
    engagement_message: str
    customer_response: str
    booking_status: Dict[str, Any]
    manufacturing_insights: Dict[str, Any]
    error: str
    # Minimal audit trail
    path: List[str]

# --- Nodes ---

def diagnostic_node(state: AgentState):
    """
    Analyses telemetry to predict failure.
    """
    print("--- Diagnostic Node ---")
    telemetry_str = json.dumps(state.get("vehicle_telemetry", {}))
    result_str = diagnostic_tool.invoke(telemetry_str)
    prediction = json.loads(result_str)
    
    return {
        "prediction": prediction,
        "path": state.get("path", []) + ["diagnostic"]
    }

def engagement_node(state: AgentState):
    """
    Generates engagement message if failure probability is high.
    """
    print("--- Engagement Node ---")
    prediction = state["prediction"]
    pred_str = json.dumps(prediction)
    message = generate_engagement_message.invoke(pred_str)
    
    return {
        "engagement_message": message,
        "path": state.get("path", []) + ["engagement"]
    }

def scheduling_node(state: AgentState):
    """
    Books the appointment based on customer mock response.
    """
    print("--- Scheduling Node ---")
    # Simulate reading customer response from state (in real app, this comes from user input)
    # mocking "Wednesday 2PM" as the accepted slot
    customer_preference = "Wednesday 2PM" 
    
    result_str = check_availability_and_book.invoke(customer_preference)
    booking_result = json.loads(result_str)
    
    return {
        "booking_status": booking_result,
        "path": state.get("path", []) + ["scheduling"]
    }

def manufacturing_node(state: AgentState):
    """
    Aggregates insights (runs in parallel or separate flow usually, but we include it here for demo).
    """
    print("--- Manufacturing Node ---")
    # Mock input
    mock_notes = "Service notes batch #452"
    result_str = manufacturing_insights_tool.invoke(mock_notes)
    insights = json.loads(result_str)
    
    return {
        "manufacturing_insights": insights,
        "path": state.get("path", []) + ["manufacturing"]
    }

def human_review_node(state: AgentState):
    print("--- Human Review ---")
    return {"path": state.get("path", []) + ["human_review"]}

# --- Conditional Logic ---

def should_engage(state: AgentState):
    """
    Decides whether to proceeed to engagement agent.
    """
    pred = state.get("prediction", {})
    prob = pred.get("failure_probability", 0.0)
    
    if prob > 0.75:
        return "engage"
    elif prob > 0.40:
        return "monitor" # End or specific monitoring state
    else:
        return "end"

def router_node(state: AgentState):
    decision = should_engage(state)
    if decision == "engage":
        return "engagement_node"
    else:
        return END # Or manufacturing insights for data collection
