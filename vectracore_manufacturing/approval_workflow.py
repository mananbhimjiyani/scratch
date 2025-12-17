class ApprovalWorkflow:
    def __init__(self):
        self.threshold_inr = 50000

    def process(self, capa):
        """
        Determines if manual approval is needed.
        """
        # Parse cost saving to int
        try:
            savings = int(capa['cost_saving'].split()[0])
        except:
            savings = 0
            
        if savings > self.threshold_inr:
             print("[Approval] High impact! Sending to Design Team for sign-off.")
             return "PENDING_MANUAL_REVIEW"
        else:
             print("[Approval] Low impact. Auto-approved.")
             return "AUTO_APPROVED"
