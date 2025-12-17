from datetime import datetime
from typing import List, Optional, Dict, Any
from sqlalchemy import String, Integer, Float, DateTime, ForeignKey, Text, JSON, Boolean
from sqlalchemy.orm import Mapped, mapped_column, relationship
from pydantic import BaseModel, Field, EmailStr
from database import Base

# --- SQLAlchemy Models ---

class Vehicle(Base):
    __tablename__ = "vehicles"

    vehicle_id: Mapped[str] = mapped_column(String, primary_key=True, index=True)
    customer_id: Mapped[str] = mapped_column(String, ForeignKey("customers.customer_id"))
    model: Mapped[str] = mapped_column(String)
    purchase_date: Mapped[datetime] = mapped_column(DateTime)
    
    # Relationships
    customer: Mapped["Customer"] = relationship(back_populates="vehicles")
    predictions: Mapped[List["Prediction"]] = relationship(back_populates="vehicle")
    appointments: Mapped[List["Appointment"]] = relationship(back_populates="vehicle")

class Customer(Base):
    __tablename__ = "customers"

    customer_id: Mapped[str] = mapped_column(String, primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String)
    phone: Mapped[str] = mapped_column(String)
    language_preference: Mapped[str] = mapped_column(String, default="English")
    
    vehicles: Mapped[List["Vehicle"]] = relationship(back_populates="customer")

class Prediction(Base):
    __tablename__ = "predictions"

    prediction_id: Mapped[str] = mapped_column(String, primary_key=True, index=True)
    vehicle_id: Mapped[str] = mapped_column(String, ForeignKey("vehicles.vehicle_id"))
    component: Mapped[str] = mapped_column(String)
    failure_probability: Mapped[float] = mapped_column(Float)
    timestamp: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    details: Mapped[Dict[str, Any]] = mapped_column(JSON, nullable=True)
    confidence_score: Mapped[float] = mapped_column(Float, nullable=True)

    vehicle: Mapped["Vehicle"] = relationship(back_populates="predictions")

class Appointment(Base):
    __tablename__ = "appointments"

    appointment_id: Mapped[str] = mapped_column(String, primary_key=True, index=True)
    vehicle_id: Mapped[str] = mapped_column(String, ForeignKey("vehicles.vehicle_id"))
    service_center_id: Mapped[str] = mapped_column(String)
    date: Mapped[datetime] = mapped_column(DateTime) # Stores date and time
    status: Mapped[str] = mapped_column(String, default="scheduled")
    engagement_id: Mapped[str] = mapped_column(String, nullable=True)

    vehicle: Mapped["Vehicle"] = relationship(back_populates="appointments")

# --- Pydantic Schemas ---

class TelematicsData(BaseModel):
    vehicle_id: str
    timestamp: datetime
    telematics: Dict[str, Any]

class PredictionResponse(BaseModel):
    prediction_id: str
    vehicle_id: str
    component: str
    failure_probability: float
    confidence_score: float
    timestamp: datetime
    details: Optional[Dict[str, Any]] = None

class EngagementRequest(BaseModel):
    prediction_id: str
    engagement_type: str = "voice_call" # voice_call, sms, whatsapp
    preferred_time: Optional[str] = None

class EngagementResponse(BaseModel):
    status: str
    engagement_id: str
    call_status: str
    call_id: Optional[str] = None

class AppointmentSlot(BaseModel):
    center_id: str
    date: str # YYYY-MM-DD
    time: str # HH:MM AM/PM

class AppointmentRequest(BaseModel):
    engagement_id: str
    selected_slot: AppointmentSlot
    customer_confirmation: bool

class AppointmentResponse(BaseModel):
    status: str
    appointment_id: str
    confirmation_sms_sent: bool
    whatsapp_sent: bool
