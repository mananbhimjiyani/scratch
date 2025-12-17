import os
import random
import json
from langchain_core.tools import tool
from langchain_google_genai import ChatGoogleGenerativeAI
from dotenv import load_dotenv

load_dotenv()

# --- Mock Data & Helpers ---

def get_mock_prediction(vehicle_id):
    """Simulates XGBoost inference."""
    # Deterministic mock based on ID end
    if vehicle_id.endswith("56"): # HERO123456
        return {
            "failure_probability": 0.85,
            "component": "Brake System",
            "confidence_score": 0.92,
            "root_causes": ["Brake pad wear: 65%", "Harsh braking"]
        }
    else:
        return {
            "failure_probability": 0.20,
            "component": "Coolant System",
            "confidence_score": 0.88,
            "root_causes": []
        }

# --- Tools ---

@tool
def diagnostic_tool(vehicle_data: str):
    """
    Analyzes vehicle telemetry to predict failure probability.
    Input: JSON string of vehicle telemetry.
    Returns: JSON string with predictions.
    """
    try:
        data = json.loads(vehicle_data)
        vehicle_id = data.get("vehicle_id", "UNKNOWN")
        prediction = get_mock_prediction(vehicle_id)
        return json.dumps(prediction)
    except Exception as e:
        return json.dumps({"error": str(e)})

@tool
def generate_engagement_message(prediction_data: str):
    """
    Generates a customer message using Gemini.
    Input: JSON string with failure prediction details.
    """
    try:
        # Use Gemini if API key is present, else Mock
        api_key = os.getenv("GOOGLE_API_KEY")
        if api_key:
            llm = ChatGoogleGenerativeAI(model="gemini-pro", temperature=0.7)
            prompt = f"""
            You are a helpful automotive service assistant. 
            Based on this failure prediction, write a short, polite text message (SMS) to the customer 'Rajesh'.
            Suggest 3 service slots.
            
            Prediction Data: {prediction_data}
            """
            response = llm.invoke(prompt)
            return response.content
        else:
            # Fallback Mock
            pred = json.loads(prediction_data)
            return f"Hi Rajesh, VectraCore detected a potential issue with your {pred.get('component', 'vehicle')}. We recommend service within 7 days. Slots: Tue 10AM, Wed 2PM."
    except Exception as e:
        return f"Error generating message: {e}"

@tool
def check_availability_and_book(slot_preference: str):
    """
    Checks slot availability and books appointment.
    Input: Customer's preferred slot (e.g., 'Tuesday 10AM').
    """
    # Mock Availability Logic
    if "Monday" in slot_preference:
        return json.dumps({"status": "failed", "reason": "Monday is a holiday"})
    
    return json.dumps({
        "status": "success", 
        "appointment_id": f"APT-{random.randint(1000,9999)}",
        "slot": slot_preference
    })

@tool
def manufacturing_insights_tool(service_notes_summary: str):
    """
    Extracts insights and CAPA recommendations from service notes.
    Input: Aggregate text of service notes.
    """
    # Mock BERTopic + Neo4j output
    return json.dumps({
        "patterns": [
            {"topic": "Brake wear in city", "count": 45, "confidence": 0.88},
            {"topic": "Coolant leak monsoon", "count": 32, "confidence": 0.75}
        ],
        "recommendation": {
            "action": "Update diagnostic threshold 12K -> 10K miles",
            "impact_value": 50000,
            "requires_approval": True
        }
    })
