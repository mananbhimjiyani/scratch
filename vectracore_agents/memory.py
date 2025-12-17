import os
import psycopg2
# from langgraph.checkpoint.postgres import PostgresSaver 
from langgraph.checkpoint.memory import MemorySaver

def get_checkpointer():
    """
    Returns a checkpointer instance.
    - Uses PostgresSaver if DATABASE_URL is set and valid.
    - Falls back to MemorySaver for local dev/testing.
    """
    db_url = os.getenv("DATABASE_URL")
    
    # For this demo/bootstrap, we default to MemorySaver to ensure it runs immediately 
    # without needing the postgres container active and migrated for langgraph schema.
    # In production code, you would uncomment the Postgres logic and ensure correct import.
    
    return MemorySaver()

    # Production logic:
    # if db_url:
    #     try:
    #         from langgraph.checkpoint.postgres import PostgresSaver # Import here to avoid error if not installed
    #         # Note: sync connection for PostgresSaver
    #         conn = psycopg2.connect(db_url)
    #         return PostgresSaver(conn)
    #     except Exception as e:
    #         print(f"Warning: Could not connect to Postgres for checkpointer: {e}")
    #         return MemorySaver()
    # else:
    #     return MemorySaver()
