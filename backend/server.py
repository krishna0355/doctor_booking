from fastapi import FastAPI, APIRouter, HTTPException, BackgroundTasks
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone, date, time
from enum import Enum
import json

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI(title="Dr. Bijay Laxmi Homeopathic Clinic API")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Enums
class ConsultationType(str, Enum):
    in_person = "in_person"
    video = "video"
    phone = "phone"

class AppointmentStatus(str, Enum):
    pending = "pending"
    confirmed = "confirmed"
    completed = "completed"
    cancelled = "cancelled"

class OrderStatus(str, Enum):
    pending = "pending"
    confirmed = "confirmed"
    processing = "processing"
    shipped = "shipped"
    delivered = "delivered"
    cancelled = "cancelled"

# Models
class Appointment(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    patient_name: str
    phone: str
    email: EmailStr
    consultation_type: ConsultationType
    appointment_date: str  # ISO format date
    appointment_time: str  # HH:MM format
    message: Optional[str] = None
    status: AppointmentStatus = AppointmentStatus.pending
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    price: int  # in paise (₹1000 = 100000 paise)

class AppointmentCreate(BaseModel):
    patient_name: str
    phone: str
    email: EmailStr
    consultation_type: ConsultationType
    appointment_date: str
    appointment_time: str
    message: Optional[str] = None

class Medicine(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    price: int  # in paise
    description: str
    quantity_available: int = 100  # mock stock
    image_url: Optional[str] = None

class CartItem(BaseModel):
    medicine_id: str
    quantity: int

class Order(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    customer_name: str
    phone: str
    email: EmailStr
    shipping_address: str
    items: List[dict]  # [{medicine_id, name, price, quantity}]
    total_amount: int  # in paise
    status: OrderStatus = OrderStatus.pending
    payment_id: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class OrderCreate(BaseModel):
    customer_name: str
    phone: str
    email: EmailStr
    shipping_address: str
    items: List[CartItem]

class Testimonial(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    patient_name: str
    rating: int  # 1-5
    review: str
    treatment_type: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    approved: bool = True

class TestimonialCreate(BaseModel):
    patient_name: str
    rating: int
    review: str
    treatment_type: str

# Sample medicines data
SAMPLE_MEDICINES = [
    {
        "id": "arnica-30c",
        "name": "Arnica 30C",
        "price": 12000,  # ₹120 in paise
        "description": "Remedy for bruises, trauma, and muscle soreness. (10g globules)",
        "image_url": "https://images.unsplash.com/photo-1564316911608-6b51e3a3cf3d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwxfHxob21lb3BhdGhpYyUyMG1lZGljaW5lfGVufDB8fHx8MTc1ODU0NTc4Mnww&ixlib=rb-4.1.0&q=85"
    },
    {
        "id": "chamomilla-30c",
        "name": "Chamomilla 30C",
        "price": 11000,  # ₹110
        "description": "For teething pain and irritability in children. (10g globules)",
        "image_url": "https://images.unsplash.com/photo-1588464190748-fd4cf6ab1909?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwyfHxob21lb3BhdGhpYyUyMG1lZGljaW5lfGVufDB8fHx8MTc1ODU0NTc4Mnww&ixlib=rb-4.1.0&q=85"
    },
    {
        "id": "nux-vomica-30c",
        "name": "Nux Vomica 30C",
        "price": 12000,  # ₹120
        "description": "For digestive upset, nausea, and irritability. (10g globules)",
        "image_url": "https://images.unsplash.com/photo-1676852148076-7a92002419f3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHw0fHxob21lb3BhdGhpYyUyMG1lZGljaW5lfGVufDB8fHx8MTc1ODU0NTc4Mnww&ixlib=rb-4.1.0&q=85"
    },
    {
        "id": "belladonna-30c",
        "name": "Belladonna 30C",
        "price": 13000,  # ₹130
        "description": "For fever, inflammation, and sudden onset symptoms. (10g globules)",
        "image_url": "https://images.unsplash.com/photo-1596444723912-89d1a1b6cf1a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwzfHxuYXR1cmFsJTIwaGVhbGluZ3xlbnwwfHx8fDE3NTg1NjQwMjV8MA&ixlib=rb-4.1.0&q=85"
    },
    {
        "id": "rhus-tox-30c",
        "name": "Rhus Tox 30C",
        "price": 12500,  # ₹125
        "description": "For joint pain, stiffness, and arthritis. (10g globules)",
        "image_url": "https://images.pexels.com/photos/5480238/pexels-photo-5480238.jpeg"
    },
    {
        "id": "bryonia-30c",
        "name": "Bryonia 30C",
        "price": 11500,  # ₹115
        "description": "For dry cough, chest pain, and body aches. (10g globules)",
        "image_url": "https://images.unsplash.com/photo-1564316911608-6b51e3a3cf3d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwxfHxob21lb3BhdGhpYyUyMG1lZGljaW5lfGVufDB8fHx8MTc1ODU0NTc4Mnww&ixlib=rb-4.1.0&q=85"
    }
]

# Mock notification function
async def send_notification(phone: str, email: str, message: str, type: str = "appointment"):
    """Mock notification - in production, integrate with Twilio/Email service"""
    print(f"MOCK {type.upper()} NOTIFICATION:")
    print(f"Phone: {phone}")
    print(f"Email: {email}")
    print(f"Message: {message}")
    return {"status": "sent", "type": type}

# Mock payment function
async def process_payment(amount: int, order_id: str):
    """Mock payment processing - in production, integrate with Razorpay"""
    import random
    success = random.choice([True, True, True, False])  # 75% success rate
    if success:
        payment_id = f"pay_mock_{uuid.uuid4().hex[:12]}"
        return {"status": "success", "payment_id": payment_id, "amount": amount}
    else:
        return {"status": "failed", "error": "Mock payment failure"}

# Helper functions
def prepare_for_mongo(data):
    """Convert datetime objects to ISO strings for MongoDB storage"""
    if isinstance(data.get('created_at'), datetime):
        data['created_at'] = data['created_at'].isoformat()
    return data

# Routes
@api_router.get("/")
async def root():
    return {"message": "Dr. Bijay Laxmi Homeopathic Clinic API is running"}

# Appointment routes
@api_router.post("/appointments", response_model=Appointment)
async def create_appointment(appointment_data: AppointmentCreate, background_tasks: BackgroundTasks):
    # Determine price based on consultation type
    price_map = {
        ConsultationType.in_person: 100000,  # ₹1000
        ConsultationType.video: 100000,      # ₹1000  
        ConsultationType.phone: 100000       # ₹1000
    }
    
    appointment_dict = appointment_data.dict()
    appointment_dict['price'] = price_map[appointment_data.consultation_type]
    appointment_obj = Appointment(**appointment_dict)
    
    # Store in database
    appointment_mongo = prepare_for_mongo(appointment_obj.dict())
    result = await db.appointments.insert_one(appointment_mongo)
    
    # Send mock notifications
    message = f"Appointment booked for {appointment_data.appointment_date} at {appointment_data.appointment_time}. Dr. Bijay Laxmi will contact you soon."
    background_tasks.add_task(send_notification, appointment_data.phone, appointment_data.email, message, "appointment")
    
    return appointment_obj

@api_router.get("/appointments", response_model=List[Appointment])
async def get_appointments():
    appointments = await db.appointments.find().to_list(1000)
    return [Appointment(**appointment) for appointment in appointments]

@api_router.get("/appointments/{appointment_id}", response_model=Appointment)
async def get_appointment(appointment_id: str):
    appointment = await db.appointments.find_one({"id": appointment_id})
    if not appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")
    return Appointment(**appointment)

@api_router.put("/appointments/{appointment_id}/status")
async def update_appointment_status(appointment_id: str, status: AppointmentStatus):
    result = await db.appointments.update_one(
        {"id": appointment_id},
        {"$set": {"status": status}}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Appointment not found")
    return {"message": "Status updated successfully"}

# Medicine routes
@api_router.get("/medicines", response_model=List[Medicine])
async def get_medicines():
    # Check if medicines exist in database, if not, populate with sample data
    count = await db.medicines.count_documents({})
    if count == 0:
        # Initialize with sample medicines
        await db.medicines.insert_many(SAMPLE_MEDICINES)
    
    medicines = await db.medicines.find().to_list(1000)
    return [Medicine(**medicine) for medicine in medicines]

@api_router.get("/medicines/{medicine_id}", response_model=Medicine)
async def get_medicine(medicine_id: str):
    medicine = await db.medicines.find_one({"id": medicine_id})
    if not medicine:
        raise HTTPException(status_code=404, detail="Medicine not found")
    return Medicine(**medicine)

# Order routes
@api_router.post("/orders", response_model=Order)
async def create_order(order_data: OrderCreate, background_tasks: BackgroundTasks):
    # Get medicine details and calculate total
    items = []
    total_amount = 0
    
    for cart_item in order_data.items:
        medicine = await db.medicines.find_one({"id": cart_item.medicine_id})
        if not medicine:
            raise HTTPException(status_code=404, detail=f"Medicine {cart_item.medicine_id} not found")
        
        item_total = medicine['price'] * cart_item.quantity
        items.append({
            "medicine_id": medicine['id'],
            "name": medicine['name'],
            "price": medicine['price'],
            "quantity": cart_item.quantity,
            "total": item_total
        })
        total_amount += item_total
    
    # Create order
    order_dict = order_data.dict()
    order_dict['items'] = items
    order_dict['total_amount'] = total_amount
    order_obj = Order(**order_dict)
    
    # Store in database
    order_mongo = prepare_for_mongo(order_obj.dict())
    result = await db.orders.insert_one(order_mongo)
    
    # Process mock payment
    payment_result = await process_payment(total_amount, order_obj.id)
    
    if payment_result['status'] == 'success':
        # Update order with payment info
        await db.orders.update_one(
            {"id": order_obj.id},
            {"$set": {"payment_id": payment_result['payment_id'], "status": "confirmed"}}
        )
        order_obj.payment_id = payment_result['payment_id']
        order_obj.status = OrderStatus.confirmed
        
        # Send confirmation notification
        message = f"Order confirmed! Payment of ₹{total_amount/100:.2f} successful. Your medicines will be delivered in 2-5 business days."
        background_tasks.add_task(send_notification, order_data.phone, order_data.email, message, "order")
    else:
        # Payment failed
        await db.orders.update_one(
            {"id": order_obj.id},
            {"$set": {"status": "cancelled"}}
        )
        order_obj.status = OrderStatus.cancelled
        raise HTTPException(status_code=400, detail="Payment failed. Please try again.")
    
    return order_obj

@api_router.get("/orders", response_model=List[Order])
async def get_orders():
    orders = await db.orders.find().to_list(1000)
    return [Order(**order) for order in orders]

@api_router.get("/orders/{order_id}", response_model=Order)
async def get_order(order_id: str):
    order = await db.orders.find_one({"id": order_id})
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    return Order(**order)

# Testimonial routes
@api_router.post("/testimonials", response_model=Testimonial)
async def create_testimonial(testimonial_data: TestimonialCreate):
    testimonial_obj = Testimonial(**testimonial_data.dict())
    testimonial_mongo = prepare_for_mongo(testimonial_obj.dict())
    result = await db.testimonials.insert_one(testimonial_mongo)
    return testimonial_obj

@api_router.get("/testimonials", response_model=List[Testimonial])
async def get_testimonials():
    testimonials = await db.testimonials.find({"approved": True}).to_list(1000)
    return [Testimonial(**testimonial) for testimonial in testimonials]

# Health check
@api_router.get("/health")
async def health_check():
    return {"status": "healthy", "service": "Dr. Bijay Laxmi Homeopathic Clinic API"}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()