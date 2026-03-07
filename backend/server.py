from fastapi import FastAPI, APIRouter, HTTPException, Request
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import math
import httpx

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# ============= MODELS =============

class HealthAssessmentInput(BaseModel):
    age: int = Field(ge=18, le=80)
    height: int = Field(ge=120, le=250, description="Height in cm")
    weight: float = Field(ge=40, le=300, description="Weight in kg")
    has_diabetes: bool = False
    has_fatty_liver: bool = False
    has_sleep_apnea: bool = False
    has_knee_pain: bool = False
    has_hypertension: bool = False

class HealthAssessmentResult(BaseModel):
    chronological_age: int
    metabolic_age: int
    bmi: float
    obesity_risk_score: int  # 0-100
    current_trajectory: List[dict]  # 10-year projection
    treatment_trajectory: List[dict]  # 10-year with treatment
    health_conditions: List[str]
    recommendations: str

class LeadCaptureInput(BaseModel):
    name: str
    phone: str
    email: Optional[EmailStr] = None
    city: str
    assessment_data: HealthAssessmentInput
    assessment_result: HealthAssessmentResult

class LeadCaptureResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    name: str
    phone: str
    city: str
    metabolic_age: int
    obesity_risk_score: int
    created_at: datetime

class LeadResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    name: str
    phone: str
    email: Optional[str]
    city: str
    age: int
    weight: float
    height: int
    bmi: float
    metabolic_age: int
    obesity_risk_score: int
    health_conditions: List[str]
    created_at: str

# ============= HEALTH CALCULATION ALGORITHMS =============

def calculate_bmi(weight_kg: float, height_cm: int) -> float:
    """Calculate BMI using WHO formula"""
    height_m = height_cm / 100
    return round(weight_kg / (height_m ** 2), 1)

def calculate_metabolic_age(bmi: float, age: int, conditions: list) -> int:
    """Calculate metabolic age based on BMI, age, and health conditions"""
    metabolic_age = age
    
    # BMI impact (WHO obesity guidelines)
    if bmi >= 40:  # Class III obesity
        metabolic_age += 15
    elif bmi >= 35:  # Class II obesity
        metabolic_age += 12
    elif bmi >= 30:  # Class I obesity
        metabolic_age += 8
    elif bmi >= 25:  # Overweight
        metabolic_age += 4
    
    # Health conditions impact
    condition_impact = {
        'diabetes': 6,
        'fatty_liver': 4,
        'sleep_apnea': 5,
        'hypertension': 5,
        'knee_pain': 2
    }
    
    for condition in conditions:
        metabolic_age += condition_impact.get(condition, 0)
    
    return min(metabolic_age, 80)  # Cap at 80

def calculate_obesity_risk_score(bmi: float, conditions: list) -> int:
    """Calculate obesity risk score (0-100)"""
    score = 0
    
    # BMI-based risk
    if bmi >= 40:
        score += 50
    elif bmi >= 35:
        score += 40
    elif bmi >= 30:
        score += 30
    elif bmi >= 25:
        score += 15
    
    # Condition-based risk
    condition_scores = {
        'diabetes': 12,
        'hypertension': 10,
        'sleep_apnea': 10,
        'fatty_liver': 8,
        'knee_pain': 5
    }
    
    for condition in conditions:
        score += condition_scores.get(condition, 0)
    
    return min(score, 100)

def generate_health_trajectory(current_age: int, bmi: float, risk_score: int, with_treatment: bool = False) -> List[dict]:
    """Generate 10-year health trajectory projection"""
    trajectory = []
    
    for year in range(11):  # 0-10 years
        age = current_age + year
        
        if with_treatment:
            # Treatment trajectory (improving)
            if year <= 2:
                weight_change = -15 * (year / 2)  # Lose 15% in 2 years
                health_score = risk_score - (risk_score * 0.4 * (year / 2))  # 40% risk reduction
            else:
                weight_change = -15  # Maintain 15% loss
                health_score = risk_score * 0.6 - (year - 2) * 2  # Continued improvement
        else:
            # Current trajectory (declining)
            weight_change = year * 2  # Gain 2% per year
            health_score = min(risk_score + (year * 5), 100)  # Risk increases
        
        trajectory.append({
            'year': year,
            'age': age,
            'health_score': max(0, min(100, int(health_score))),
            'weight_change_percent': round(weight_change, 1)
        })
    
    return trajectory

# ============= API ENDPOINTS =============

@api_router.get("/")
async def root():
    return {"message": "Metabolic Future Clinic API"}

@api_router.post("/assessment/calculate", response_model=HealthAssessmentResult)
async def calculate_health_assessment(data: HealthAssessmentInput):
    """Calculate metabolic age and health projections"""
    try:
        # Calculate BMI
        bmi = calculate_bmi(data.weight, data.height)
        
        # Gather health conditions
        conditions = []
        if data.has_diabetes:
            conditions.append('diabetes')
        if data.has_fatty_liver:
            conditions.append('fatty_liver')
        if data.has_sleep_apnea:
            conditions.append('sleep_apnea')
        if data.has_hypertension:
            conditions.append('hypertension')
        if data.has_knee_pain:
            conditions.append('knee_pain')
        
        # Calculate metabolic age
        metabolic_age = calculate_metabolic_age(bmi, data.age, conditions)
        
        # Calculate risk score
        risk_score = calculate_obesity_risk_score(bmi, conditions)
        
        # Generate trajectories
        current_trajectory = generate_health_trajectory(data.age, bmi, risk_score, with_treatment=False)
        treatment_trajectory = generate_health_trajectory(data.age, bmi, risk_score, with_treatment=True)
        
        # Generate recommendations
        if bmi >= 35:
            recommendations = "Based on your assessment, bariatric surgery may provide significant long-term benefits for metabolic health and weight management."
        elif bmi >= 30:
            recommendations = "The Allurion Gastric Balloon could be an excellent non-surgical option to initiate your weight loss journey."
        else:
            recommendations = "A comprehensive metabolic coaching program with lifestyle optimization may be the right path for you."
        
        return HealthAssessmentResult(
            chronological_age=data.age,
            metabolic_age=metabolic_age,
            bmi=bmi,
            obesity_risk_score=risk_score,
            current_trajectory=current_trajectory,
            treatment_trajectory=treatment_trajectory,
            health_conditions=conditions,
            recommendations=recommendations
        )
    
    except Exception as e:
        logging.error(f"Assessment calculation error: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to calculate assessment")

@api_router.post("/leads/capture", response_model=LeadCaptureResponse)
async def capture_lead(lead: LeadCaptureInput):
    """Capture patient lead with assessment data"""
    try:
        lead_id = str(uuid.uuid4())
        lead_doc = {
            "id": lead_id,
            "name": lead.name,
            "phone": lead.phone,
            "email": lead.email,
            "city": lead.city,
            "age": lead.assessment_data.age,
            "height": lead.assessment_data.height,
            "weight": lead.assessment_data.weight,
            "bmi": lead.assessment_result.bmi,
            "metabolic_age": lead.assessment_result.metabolic_age,
            "obesity_risk_score": lead.assessment_result.obesity_risk_score,
            "health_conditions": lead.assessment_result.health_conditions,
            "has_diabetes": lead.assessment_data.has_diabetes,
            "has_fatty_liver": lead.assessment_data.has_fatty_liver,
            "has_sleep_apnea": lead.assessment_data.has_sleep_apnea,
            "has_knee_pain": lead.assessment_data.has_knee_pain,
            "has_hypertension": lead.assessment_data.has_hypertension,
            "recommendations": lead.assessment_result.recommendations,
            "current_trajectory": lead.assessment_result.current_trajectory,
            "treatment_trajectory": lead.assessment_result.treatment_trajectory,
            "created_at": datetime.now(timezone.utc).isoformat()
        }
        
        await db.leads.insert_one(lead_doc)
        
        # TODO: Send email notification when Resend API key is configured
        
        return LeadCaptureResponse(
            id=lead_id,
            name=lead.name,
            phone=lead.phone,
            city=lead.city,
            metabolic_age=lead.assessment_result.metabolic_age,
            obesity_risk_score=lead.assessment_result.obesity_risk_score,
            created_at=datetime.now(timezone.utc)
        )
    
    except Exception as e:
        logging.error(f"Lead capture error: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to capture lead")

@api_router.get("/leads", response_model=List[LeadResponse])
async def get_leads():
    """Get all captured leads (admin endpoint)"""
    try:
        leads = await db.leads.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
        return leads
    except Exception as e:
        logging.error(f"Get leads error: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to retrieve leads")

# ============= META LEAD ADS WEBHOOK =============

@api_router.get("/meta/webhook")
async def verify_meta_webhook(request: Request):
    """Webhook verification for Meta Lead Ads"""
    mode = request.query_params.get('hub.mode')
    token = request.query_params.get('hub.verify_token')
    challenge = request.query_params.get('hub.challenge')
    
    verify_token = os.environ.get('META_VERIFY_TOKEN', 'metabolic_future_2024')
    
    if mode == 'subscribe' and token == verify_token:
        logging.info("Meta webhook verified successfully")
        return int(challenge)
    else:
        logging.warning("Meta webhook verification failed")
        raise HTTPException(status_code=403, detail="Verification failed")

@api_router.post("/meta/webhook")
async def receive_meta_lead(request: Request):
    """Receive lead data from Meta Lead Ads"""
    try:
        data = await request.json()
        logging.info(f"Received Meta webhook data: {data}")
        
        # Process lead data
        if data.get('object') == 'page':
            for entry in data.get('entry', []):
                for change in entry.get('changes', []):
                    if change.get('field') == 'leadgen':
                        lead_id = change['value']['leadgen_id']
                        
                        # Fetch full lead data from Facebook API
                        lead_data = await fetch_meta_lead_data(lead_id)
                        
                        # Store in database
                        await store_meta_lead(lead_data)
                        
                        logging.info(f"New Meta lead stored: {lead_id}")
        
        return {"status": "success"}
    
    except Exception as e:
        logging.error(f"Meta webhook error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

async def fetch_meta_lead_data(lead_id: str):
    """Fetch lead details from Facebook Graph API"""
    access_token = os.environ.get('META_PAGE_ACCESS_TOKEN', '')
    
    if not access_token:
        logging.warning("META_PAGE_ACCESS_TOKEN not configured")
        return None
    
    url = f"https://graph.facebook.com/v18.0/{lead_id}"
    params = {
        'access_token': access_token,
        'fields': 'id,created_time,field_data'
    }
    
    async with httpx.AsyncClient() as client:
        response = await client.get(url, params=params)
        if response.status_code == 200:
            return response.json()
        else:
            logging.error(f"Failed to fetch Meta lead data: {response.text}")
            return None

async def store_meta_lead(lead_data):
    """Store Meta lead in database"""
    if not lead_data:
        return
    
    field_data = {field['name']: field['values'][0] for field in lead_data.get('field_data', [])}
    
    lead_doc = {
        "id": str(uuid.uuid4()),
        "source": "meta_lead_ads",
        "meta_lead_id": lead_data.get('id'),
        "name": field_data.get('full_name', ''),
        "phone": field_data.get('phone_number', ''),
        "email": field_data.get('email', ''),
        "city": field_data.get('city', ''),
        "weight": field_data.get('weight', ''),
        "treatment_interest": field_data.get('treatment_interest', ''),
        "created_at": lead_data.get('created_time'),
        "processed_at": datetime.now(timezone.utc).isoformat()
    }
    
    await db.meta_leads.insert_one(lead_doc)
    logging.info(f"Meta lead stored in database: {lead_doc['id']}")
    return lead_doc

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