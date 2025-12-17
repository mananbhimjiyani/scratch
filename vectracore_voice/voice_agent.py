import asyncio
from twilio_handler import TwilioHandler
from gcp_handlers import GoogleSpeechToText, GoogleTextToSpeech
from gpt_integration import ConversationIntelligence
from conversation_flow import ConversationFlow, ConversationState

class VoiceAgent:
    def __init__(self):
        self.twilio = TwilioHandler()
        self.stt = GoogleSpeechToText()
        self.tts = GoogleTextToSpeech()
        self.gpt = ConversationIntelligence()
        self.flow = ConversationFlow()
        
    async def handle_call_flow(self, customer_phone, prediction_details):
        """
        Simulates the entire call loop for demonstration.
        In production, this would be event-driven by Twilio Webhooks.
        """
        print(f"\n--- Starting Call to {customer_phone} ---")
        
        # 1. Initiate Call
        call_sid = self.twilio.initiate_call(customer_phone, "http://vectracore.api/voice")
        if not call_sid:
            return "Failed"
            
        self.flow.transition(None) # To Greeting
            
        # 2. Greeting
        greeting_text = f"Namaste. Main Hero Service se bol rahi hoon. Aapke vehicle mein {prediction_details['component']} ka issue detect hua hai."
        self.tts.synthesize_text(greeting_text, "greeting.mp3")
        # Play audio...
        
        self.flow.transition(None) # To Explanation/Negotiation
        
        # 3. Negotiation Loop
        # Simulate customer input
        print("\n[Simulating Conversation]")
        user_inputs = ["Kya problem hai?", "Achha, kab aa sakta hoon?", "Wednesday wala theek hai"]
        
        for user_input in user_inputs:
            print(f"\nCustomer: {user_input}")
            # STT (Mocked)
            text = self.stt.transcribe_audio(b'mock_audio')
            
            # GPT
            response = self.gpt.generate_response(self.flow.history, user_input, {"prediction": prediction_details})
            print(f"Agent: {response['text']}")
            
            # TTS
            self.tts.synthesize_text(response['text'], "response.mp3")
            
            # State Update
            self.flow.transition(response['intent'])
            
            if self.flow.state == ConversationState.CONFIRMED:
                print("\n>>> Booking Confirmed! Ending Call.")
                break
                
        return "Success"

if __name__ == "__main__":
    agent = VoiceAgent()
    pred_data = {
        "component": "Brake System",
        "failure_probability": 0.85
    }
    asyncio.run(agent.handle_call_flow("+919876543210", pred_data))
