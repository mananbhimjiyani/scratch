import uuid
import json
from orchestration import create_agent_graph

def run_telematics_workflow(telematics_data):
    app = create_agent_graph()
    
    thread_id = str(uuid.uuid4())
    config = {"configurable": {"thread_id": thread_id}}
    
    initial_state = {
        "vehicle_telemetry": telematics_data,
        "path": []
    }
    
    print(f"Starting workflow for thread {thread_id}...")
    
    # Run the graph
    # LangGraph returns the final state
    result = app.invoke(initial_state, config=config)
    
    print("\nWorkflow Complete.")
    print("Final Path:", result.get("path"))
    print("Final Prediction:", json.dumps(result.get("prediction"), indent=2))
    
    if "engagement_message" in result:
        print("Generated Message:", result["engagement_message"])
    
    if "booking_status" in result:
        print("Booking Result:", result["booking_status"])
        
    return result

if __name__ == "__main__":
    # Test Case 1: High Failure Probability
    high_risk_data = {
        "vehicle_id": "HERO123456",
        "timestamp": "2025-12-17T10:30:00Z",
        "telematics": {"brakes": {"pad_wear": 65}}
    }
    
    print("=== TEST CASE 1: High Risk Vehicle ===")
    run_telematics_workflow(high_risk_data)
    
    print("\n" + "="*30 + "\n")
    
    # Test Case 2: Low Risk Vehicle
    low_risk_data = {
        "vehicle_id": "HERO999999",
        "timestamp": "2025-12-17T11:00:00Z",
        "telematics": {"brakes": {"pad_wear": 10}}
    }
    
    print("=== TEST CASE 2: Low Risk Vehicle ===")
    run_telematics_workflow(low_risk_data)
