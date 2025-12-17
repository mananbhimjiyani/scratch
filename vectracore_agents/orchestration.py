from langgraph.graph import StateGraph, END
from agents import (
    AgentState,
    diagnostic_node,
    engagement_node,
    scheduling_node,
    manufacturing_node,
    human_review_node
)
from memory import get_checkpointer

def create_agent_graph():
    workflow = StateGraph(AgentState)
    
    # Add Nodes
    workflow.add_node("diagnostic", diagnostic_node)
    workflow.add_node("engagement", engagement_node)
    workflow.add_node("scheduling", scheduling_node)
    workflow.add_node("human_review", human_review_node)
    
    # Add Edges
    workflow.set_entry_point("diagnostic")
    
    # Conditional Edge
    workflow.add_conditional_edges(
        "diagnostic",
        lambda state: "engagement" if state["prediction"]["failure_probability"] > 0.75 else "end",
        {
            "engagement": "engagement",
            "end": END
        }
    )
    
    workflow.add_edge("engagement", "scheduling")
    workflow.add_edge("scheduling", END)
    
    # Optional: Escalation path example
    # workflow.add_edge("scheduling", "human_review") # if failed
    
    checkpointer = get_checkpointer()
    app = workflow.compile(checkpointer=checkpointer)
    
    return app
