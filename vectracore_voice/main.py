import asyncio
from voice_agent import VoiceAgent

async def main():
    agent = VoiceAgent()
    
    # Mock data from upstream
    prediction_details = {
        "component": "Brake System",
        "failure_probability": 0.85,
        "location": "Delhi NCR"
    }
    
    customer_phone = "+919876543210"
    
    print("Initiating Voice Engagement Workflow...")
    result = await agent.handle_call_flow(customer_phone, prediction_details)
    print(f"Workflow result: {result}")

if __name__ == "__main__":
    asyncio.run(main())
