/**
 * Meta Lead Ads Integration Guide
 * 
 * This file contains the server-side webhook handler for Meta Lead Ads.
 * When someone submits a lead form on Instagram/Facebook ads, Meta will send
 * the lead data to this webhook endpoint.
 */

// Add this to your backend server.py

/**
 * SETUP INSTRUCTIONS:
 * 
 * 1. Go to Facebook Business Manager (business.facebook.com)
 * 2. Navigate to Events Manager
 * 3. Create a new Lead Access token
 * 4. Add webhook URL: https://future-weight.preview.emergentagent.com/api/meta/webhook
 * 5. Subscribe to 'leadgen' events
 * 6. Add VERIFY_TOKEN and PAGE_ACCESS_TOKEN to backend/.env
 * 
 * Environment variables needed:
 * META_VERIFY_TOKEN=your_custom_verify_token
 * META_PAGE_ACCESS_TOKEN=your_facebook_page_access_token
 * META_PIXEL_ID=your_facebook_pixel_id
 */

// Backend webhook endpoint (add to server.py)

/*
from fastapi import Request, HTTPException
import hmac
import hashlib
import os

META_VERIFY_TOKEN = os.environ.get('META_VERIFY_TOKEN', 'metabolic_future_2024')
META_PAGE_ACCESS_TOKEN = os.environ.get('META_PAGE_ACCESS_TOKEN', '')

@api_router.get("/meta/webhook")
async def verify_webhook(request: Request):
    """Webhook verification for Meta Lead Ads"""
    mode = request.query_params.get('hub.mode')
    token = request.query_params.get('hub.verify_token')
    challenge = request.query_params.get('hub.challenge')
    
    if mode == 'subscribe' and token == META_VERIFY_TOKEN:
        logging.info("Meta webhook verified successfully")
        return int(challenge)
    else:
        raise HTTPException(status_code=403, detail="Verification failed")

@api_router.post("/meta/webhook")
async def receive_lead(request: Request):
    """Receive lead data from Meta Lead Ads"""
    try:
        data = await request.json()
        
        # Verify webhook signature
        signature = request.headers.get('X-Hub-Signature-256', '')
        
        # Process lead data
        if data.get('object') == 'page':
            for entry in data.get('entry', []):
                for change in entry.get('changes', []):
                    if change.get('field') == 'leadgen':
                        lead_id = change['value']['leadgen_id']
                        
                        # Fetch full lead data from Facebook API
                        lead_data = await fetch_lead_data(lead_id)
                        
                        # Store in database
                        await store_meta_lead(lead_data)
                        
                        # Send notification
                        logging.info(f"New Meta lead received: {lead_id}")
        
        return {"status": "success"}
    
    except Exception as e:
        logging.error(f"Meta webhook error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

async def fetch_lead_data(lead_id: str):
    """Fetch lead details from Facebook Graph API"""
    import httpx
    
    url = f"https://graph.facebook.com/v18.0/{lead_id}"
    params = {
        'access_token': META_PAGE_ACCESS_TOKEN,
        'fields': 'id,created_time,field_data'
    }
    
    async with httpx.AsyncClient() as client:
        response = await client.get(url, params=params)
        return response.json()

async def store_meta_lead(lead_data):
    """Store Meta lead in database"""
    field_data = {field['name']: field['values'][0] for field in lead_data.get('field_data', [])}
    
    lead_doc = {
        "id": str(uuid.uuid4()),
        "source": "meta_lead_ads",
        "meta_lead_id": lead_data.get('id'),
        "name": field_data.get('full_name', ''),
        "phone": field_data.get('phone_number', ''),
        "email": field_data.get('email', ''),
        "city": field_data.get('city', ''),
        "created_at": lead_data.get('created_time'),
        "processed_at": datetime.now(timezone.utc).isoformat()
    }
    
    await db.meta_leads.insert_one(lead_doc)
    return lead_doc
*/

export const MetaLeadAdsSetup = {
  webhookUrl: 'https://future-weight.preview.emergentagent.com/api/meta/webhook',
  verifyToken: 'metabolic_future_2024', // Change this in production
  
  instructions: `
    COMPLETE META LEAD ADS SETUP:
    
    1. CREATE LEAD FORM IN META BUSINESS SUITE:
       - Go to facebook.com/ads/lead_ads/forms
       - Click "Create Form"
       - Choose "More volume" option
       - Add fields: Full Name, Phone Number, Email, City
       - Add custom question: "What is your current weight?" (optional)
       - Add custom question: "Which treatment interests you?" 
         Options: Gastric Balloon, Bariatric Surgery, Not Sure
       
    2. SETUP WEBHOOK IN META:
       - Go to developers.facebook.com
       - Select your app
       - Products → Webhooks → Page
       - Click "Subscribe to this object"
       - Callback URL: https://future-weight.preview.emergentagent.com/api/meta/webhook
       - Verify Token: metabolic_future_2024
       - Subscribe to: leadgen
       
    3. GET ACCESS TOKEN:
       - Go to developers.facebook.com/tools/accesstoken
       - Generate Page Access Token
       - Grant permissions: pages_manage_ads, pages_read_engagement, leads_retrieval
       - Add token to backend/.env as META_PAGE_ACCESS_TOKEN
       
    4. CREATE INSTAGRAM AD:
       - Go to Meta Ads Manager
       - Create new campaign → Lead Generation
       - Choose Instagram placement
       - Select your lead form
       - Target: India, Age 25-50, Interests: Weight Loss, Fitness, Health
       - Use hero section copy and images from website
       
    5. TEST WEBHOOK:
       - Use Graph API Explorer to send test lead
       - Verify lead appears in database
       - Check webhook logs in backend
  `,
};

export default MetaLeadAdsSetup;
