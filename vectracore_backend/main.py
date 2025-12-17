import os
import logging
import asyncio
import json
import uuid
from datetime import datetime
from typing import List, Optional
from contextlib import asynccontextmanager

from fastapi import FastAPI, Depends, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from aiokafka import AIOKafkaProducer
from dotenv import load_dotenv

from database import get_db, engine, Base
import models

# --- Configuration & Setup ---
load_dotenv()

# Logger setup
logging.basicConfig(level=getattr(logging, os.getenv("LOG_LEVEL", "INFO")))
logger = logging.getLogger("vectracore")

# Kafka Configuration
KAFKA_BOOTSTRAP_SERVERS = os.getenv("KAFKA_BOOTSTRAP_SERVERS", "localhost:9092")
kafka_producer = None

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Connect to Kafka
    global kafka_producer
    try:
        kafka_producer = AIOKafkaProducer(bootstrap_servers=KAFKA_BOOTSTRAP_SERVERS)
        await kafka_producer.start()
        logger.info("Kafka producer started.")
    except Exception as e:
        logger.warning(f"Failed to start Kafka producer: {e}. Running without Kafka.")
        kafka_producer = None
    
    # Create DB tables (for Dev/Demo only - usually use Alembic)
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    
    yield
    
    # Shutdown: Stop Kafka
    if kafka_producer:
        await kafka_producer.stop()
        logger.info("Kafka producer stopped.")

app = FastAPI(title="VectraCore API", version="1.0.0", lifespan=lifespan)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Middleware for request logging
@app.middleware("http")
async def log_requests(request, call_next):
    logger.info(f"Request: {request.method} {request.url}")
    response = await call_next(request)
    logger.info(f"Response status: {response.status_code}")
    return response


# --- Utility Functions ---

async def publish_to_kafka(topic: str, message: dict):
    if kafka_producer:
        try:
            value_json = json.dumps(message).encode('utf-8')
            await kafka_producer.send_and_wait(topic, value_json)
        except Exception as e:
            logger.error(f"Error publishing to Kafka: {e}")
    else:
        logger.info(f"[MOCK KAFKA] Would publish to {topic}: {message}")


# --- Endpoints ---

@app.post("/api/v1/telematics/ingest", response_model=dict)
async def ingest_telematics(data: models.TelematicsData):
    """
    Ingest vehicle telematics data and push to processing stream.
    """
    try:
        message_id = f"MSG-{uuid.uuid4()}"
        payload = data.model_dump()
        payload["message_id"] = message_id
        # Serialize datetime for Kafka
        payload["timestamp"] = payload["timestamp"].isoformat()
        
        await publish_to_kafka("telematics-stream", payload)
        
        return {
            "status": "success",
            "message_id": message_id,
            "processing_status": "queued",
            "eta_prediction_seconds": 5
        }
    except Exception as e:
        logger.error(f"Ingest error: {e}")
        raise HTTPException(status_code=500, detail="Internal Server Error")

@app.get("/api/v1/predictions/vehicle/{vehicle_id}", response_model=dict)
async def get_predictions(
    vehicle_id: str, 
    include_history: bool = False, 
    days: int = 7,
    db: AsyncSession = Depends(get_db)
):
    """
    Get failure predictions for a vehicle.
    """
    try:
        # Fetch latest prediction
        stmt = select(models.Prediction).where(
            models.Prediction.vehicle_id == vehicle_id
        ).order_by(models.Prediction.timestamp.desc()).limit(1)
        
        result = await db.execute(stmt)
        latest_prediction = result.scalars().first()
        
        prediction_history = []
        if include_history:
            # Fetch history logic here (omitted for brevity)
            pass

        if not latest_prediction:
            # Return MOCK data if no db record found for demo purposes
            mock_pred = {
                "component": "Brake System",
                "failure_probability": 0.85,
                "confidence_score": 0.92,
                "remaining_useful_life_days": 7,
                "recommended_action": "Schedule service within 7 days",
                "severity": "HIGH",
                "root_causes": ["Brake pad wear: 65%"]
            }
            return {
                "vehicle_id": vehicle_id,
                "latest_prediction": mock_pred,
                "prediction_history": []
            }

        return {
            "vehicle_id": vehicle_id,
            "latest_prediction": {
                "component": latest_prediction.component,
                "failure_probability": latest_prediction.failure_probability,
                "confidence_score": latest_prediction.confidence_score,
                "details": latest_prediction.details
            },
            "prediction_history": prediction_history
        }
    except Exception as e:
        logger.error(f"Prediction fetch error: {e}")
        raise HTTPException(status_code=500, detail="Internal Server Error")

@app.post("/api/v1/engagement/initiate", response_model=models.EngagementResponse)
async def initiate_engagement(request: models.EngagementRequest):
    """
    Trigger engagement agent (Voice/SMS/WhatsApp).
    """
    try:
        engagement_id = f"ENG-{uuid.uuid4()}"
        call_id = f"CALL-{uuid.uuid4()}"
        
        # Trigger agent logic would go here (or push to queue)
        logger.info(f"Initiating engagement {engagement_id} for prediction {request.prediction_id}")
        
        return {
            "status": "success",
            "engagement_id": engagement_id,
            "call_status": "initiated",
            "call_id": call_id
        }
    except Exception as e:
        logger.error(f"Engagement error: {e}")
        raise HTTPException(status_code=500, detail="Failed to initiate engagement")

@app.post("/api/v1/appointments/book", response_model=models.AppointmentResponse)
async def book_appointment(request: models.AppointmentRequest, db: AsyncSession = Depends(get_db)):
    """
    Book a service appointment.
    """
    try:
        # Mock capacity check
        appointment_id = f"APT-{uuid.uuid4()}"
        
        # Save to DB
        # new_appt = models.Appointment(...)
        # db.add(new_appt)
        # await db.commit()
        
        logger.info(f"Booking appointment {appointment_id} for engagement {request.engagement_id}")
        
        return {
            "status": "success",
            "appointment_id": appointment_id,
            "confirmation_sms_sent": True,
            "whatsapp_sent": True
        }
    except Exception as e:
        logger.error(f"Booking error: {e}")
        raise HTTPException(status_code=500, detail="Failed to book appointment")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
