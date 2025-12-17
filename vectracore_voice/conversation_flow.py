class ConversationState:
    INIT = "INIT"
    GREETING = "GREETING"
    EXPLANATION = "EXPLANATION"
    NEGOTIATION = "NEGOTIATION"
    CONFIRMED = "CONFIRMED"
    ENDED = "ENDED"

class ConversationFlow:
    def __init__(self):
        self.state = ConversationState.INIT
        self.history = []

    def transition(self, intent):
        if self.state == ConversationState.INIT:
            self.state = ConversationState.GREETING
        elif self.state == ConversationState.GREETING:
            self.state = ConversationState.EXPLANATION
        elif self.state == ConversationState.EXPLANATION:
            self.state = ConversationState.NEGOTIATION
        elif self.state == ConversationState.NEGOTIATION:
            if intent == "booking_confirmed":
                self.state = ConversationState.CONFIRMED
            else:
                self.state = ConversationState.NEGOTIATION # Stay in loop
        elif self.state == ConversationState.CONFIRMED:
            self.state = ConversationState.ENDED
            
        print(f"State transition: -> {self.state}")
        return self.state
