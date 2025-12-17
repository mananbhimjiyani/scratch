import sys
import asyncio
from main import app

async def verify_startup():
    print("Verifying app startup...")
    # Just checking if we can import the app and access its routes
    for route in app.routes:
        print(f"Route found: {route.path}")
    print("Verification successful!")

if __name__ == "__main__":
    try:
        asyncio.run(verify_startup())
    except Exception as e:
        print(f"Verification failed: {e}")
        sys.exit(1)
