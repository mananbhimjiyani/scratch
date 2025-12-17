class CAPAGenerator:
    def __init__(self):
        pass

    def generate_recommendation(self, rca_result):
        """
        Generates Corrective and Preventive Action (CAPA).
        """
        cause = rca_result['cause']
        
        if "Brake" in cause:
            return {
                "action": "Update diagnostic threshold 12K -> 10K miles",
                "impact_forecast": "Prevents ~40 failures/year",
                "cost_saving": "200000 INR",
                "deploy_time": "48 hours"
            }
        
        return {
            "action": "Investigate further",
            "impact_forecast": "Unknown",
            "cost_saving": "0",
            "deploy_time": "N/A"
        }
