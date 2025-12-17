import os
import json
# from openai import OpenAI

class ConversationIntelligence:
    def __init__(self):
        self.api_key = os.getenv("OPENAI_API_KEY", "mock-key")
        # self.client = OpenAI(api_key=self.api_key)
        print("ConversationIntelligence: Initialized")

    def generate_response(self, conversation_history, user_input, context):
        """
        Generates a response based on history and context.
        """
        print(f"[MOCK GPT] Processing input: '{user_input}' with context keys: {list(context.keys())}")
        
        # Logic to return a structured response or just text
        # In this specific flow, we want to know if appointment is booked
        
        if "Wednesday" in user_input:
            return {
                "text": "Bilkul, Wednesday 2 PM pe appointment book ho gayi. Aapko SMS milenga confirmation ke liye.",
                "intent": "booking_confirmed",
                "slot_selected": "Wednesday 2 PM"
            }
        else:
             return {
                "text": "Aapke liye 3 slots available hain. Tuesday 10 AM, Wednesday 2 PM, Thursday 9 AM. Aap kaunsa prefer karenge?",
                "intent": "negotiation",
                "slot_selected": None
            }
