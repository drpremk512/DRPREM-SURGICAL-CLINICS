# Meta Pixel & Lead Ads Integration Guide
## Metabolic Future Clinic Website

---

## 📱 COMPLETE SETUP INSTRUCTIONS

### PHASE 1: META PIXEL SETUP (15 minutes)

#### Step 1: Get Your Meta Pixel ID

1. Go to **Facebook Business Manager**: https://business.facebook.com
2. Click **Business Settings** (gear icon)
3. Navigate to **Data Sources** → **Pixels**
4. If you don't have a pixel:
   - Click **Add** → **Create a Pixel**
   - Name it: "Metabolic Future Clinic Pixel"
   - Click **Create Pixel**
5. **Copy the Pixel ID** (16-digit number)

#### Step 2: Add Pixel ID to Website

1. Add to `/app/frontend/.env`:
   ```
   REACT_APP_META_PIXEL_ID=YOUR_16_DIGIT_PIXEL_ID
   ```

2. Restart the frontend:
   ```bash
   sudo supervisorctl restart frontend
   ```

#### Step 3: Verify Pixel Installation

1. Install **Meta Pixel Helper** Chrome extension
2. Visit your website: https://future-weight.preview.emergentagent.com
3. Check that the extension shows pixel is active
4. Test events:
   - PageView should fire on page load
   - InitiateCheckout when starting BMI calculator
   - CompleteRegistration when completing BMI
   - Lead when submitting lead form

---

### PHASE 2: META LEAD ADS WEBHOOK (20 minutes)

#### Step 1: Get Page Access Token

1. Go to **Graph API Explorer**: https://developers.facebook.com/tools/explorer
2. Select your Facebook Page from dropdown
3. Click **Get Token** → **Get Page Access Token**
4. Grant permissions:
   - `pages_manage_ads`
   - `pages_read_engagement`
   - `leads_retrieval`
5. **Copy the access token** (starts with EAA...)
6. Click **Access Token Debugger** to get long-lived token (60 days)

#### Step 2: Add Tokens to Backend

1. Add to `/app/backend/.env`:
   ```
   META_VERIFY_TOKEN=metabolic_future_2024_secure
   META_PAGE_ACCESS_TOKEN=YOUR_LONG_LIVED_ACCESS_TOKEN
   META_PIXEL_ID=YOUR_16_DIGIT_PIXEL_ID
   ```

2. Restart backend:
   ```bash
   sudo supervisorctl restart backend
   ```

#### Step 3: Setup Webhook in Facebook

1. Go to **Meta for Developers**: https://developers.facebook.com
2. Select your app (or create new app → Business type)
3. Add **Webhooks** product
4. Click **Create Subscription** for Pages
5. **Callback URL**: 
   ```
   https://future-weight.preview.emergentagent.com/api/meta/webhook
   ```
6. **Verify Token**: `metabolic_future_2024_secure`
7. Subscribe to field: **leadgen**
8. Click **Verify and Save**

#### Step 4: Test Webhook

1. Go to **Graph API Explorer**
2. Select your app and page
3. Make GET request:
   ```
   GET /v18.0/YOUR_PAGE_ID/leadgen_forms
   ```
4. You should see your lead forms listed
5. Check backend logs:
   ```bash
   tail -f /var/log/supervisor/backend.out.log
   ```

---

### PHASE 3: CREATE INSTAGRAM LEAD AD (30 minutes)

#### Step 1: Create Lead Form

1. Go to **Meta Business Suite**: https://business.facebook.com
2. Navigate to **All Tools** → **Forms Library**
3. Click **Create Form**
4. Choose **More volume** intent
5. Configure form:
   - **Intro**: "Get Your Free Metabolic Health Assessment"
   - **Headline**: "Discover Your Path to Sustainable Weight Loss"
   - **Description**: "Calculate your metabolic age and see personalized treatment options from Dr Prem Kumar."
   
6. **Add Questions**:
   - Full Name (pre-filled)
   - Phone Number (with country code)
   - Email Address (pre-filled)
   - City (short answer)
   - Custom Question: "What is your current weight (in kg)?" (short answer)
   - Custom Question: "Which treatment interests you?"
     * Gastric Balloon (Non-Surgical)
     * Bariatric Surgery
     * Not Sure - Need Guidance

7. **Privacy Policy**: Add your privacy policy URL
8. **Thank You Screen**:
   - "Thank you! Dr Prem's team will contact you within 24 hours."
   - Add WhatsApp button (optional): https://wa.me/917624959567

#### Step 2: Create Instagram Ad Campaign

1. Go to **Meta Ads Manager**: https://adsmanager.facebook.com
2. Click **Create** → **Lead Generation**
3. **Campaign Setup**:
   - Name: "Metabolic Future - Lead Gen Q1 2024"
   - Budget: ₹500-1000/day (adjust based on goals)

4. **Ad Set Setup**:
   - **Conversion Location**: Instant Forms
   - **Location**: India (or specific cities: Bangalore, Mumbai, Delhi, etc.)
   - **Age**: 25-55
   - **Gender**: All
   - **Detailed Targeting**:
     * Interests: Weight Loss, Fitness & Wellness, Health, Bariatric Surgery
     * Behaviors: Health & Wellness → Weight Loss
   - **Placements**: Manual → Instagram Feed, Instagram Stories
   - **Optimization**: Lead Generation

5. **Ad Creative**:
   - **Primary Text**: 
     ```
     "Struggling with weight loss? 🎯
     
     Find out your Metabolic Age and discover why diets often fail.
     
     Dr Prem Kumar (MS, FMAS, FRCS) offers advanced medical solutions:
     ✅ Non-Surgical Gastric Balloon
     ✅ Bariatric Surgery
     ✅ Long-term Metabolic Health Support
     
     Get your FREE health assessment now! 👇"
     ```
   
   - **Headline**: "Calculate Your Metabolic Age"
   - **Description**: "From Dr Prem Kumar - Advanced Weight Loss Solutions"
   
   - **Media**:
     * Use hero section background image
     * Or create carousel with:
       1. Hero image with headline
       2. BMI calculator screenshot
       3. Dr Prem Kumar photo
       4. Success story results
   
   - **Call to Action**: "Get Quote" or "Learn More"
   - **Instant Form**: Select the form you created

6. Click **Publish**

#### Step 3: Test Lead Submission

1. Find your ad in Instagram (may take 15-30 minutes to appear)
2. Submit a test lead with your own info
3. Check:
   - Backend logs for webhook receipt
   - Database for lead storage:
     ```bash
     # Check if lead was stored
     mongosh
     use test_database
     db.meta_leads.find().pretty()
     ```

---

### PHASE 4: ADVANCED TRACKING SETUP (Optional, 15 minutes)

#### Custom Conversions

1. Go to **Events Manager** → **Custom Conversions**
2. Create conversions for:
   - **BMI Calculator Completed**: Rule = URL contains `/assessment` AND Event = CompleteRegistration
   - **Lead Captured**: Event = Lead
   - **WhatsApp Clicked**: Event = Contact
   - **Consultation Booked**: Event = Schedule

#### Conversion API (Server-Side Tracking)

For better tracking accuracy, implement Conversions API:
1. Generate Conversions API access token in Events Manager
2. Add to backend/.env: `META_CONVERSIONS_API_TOKEN=your_token`
3. Update lead capture endpoints to send server-side events

---

### PHASE 5: MONITORING & OPTIMIZATION

#### Daily Checks

1. **Meta Ads Manager**:
   - Check lead cost (₹200-400 is good for medical leads)
   - Monitor quality score
   - Review which creatives perform best

2. **Events Manager**:
   - Verify pixel events are firing
   - Check event match quality (should be >6.0)

3. **Backend Logs**:
   ```bash
   # Check for webhook errors
   tail -f /var/log/supervisor/backend.err.log | grep -i meta
   ```

4. **Database**:
   ```bash
   # Count leads by source
   mongosh
   use test_database
   db.meta_leads.countDocuments()
   db.leads.countDocuments()
   ```

#### Optimization Tips

1. **If cost per lead is too high**:
   - Expand targeting (add more interests)
   - Test different ad creatives
   - Simplify lead form (remove optional questions)

2. **If lead quality is poor**:
   - Add qualification question ("What is your BMI?" with ranges)
   - Increase age targeting to 30+
   - Focus on "high intent" keywords in targeting

3. **If leads aren't converting to patients**:
   - Improve follow-up speed (call within 5 minutes)
   - Send WhatsApp message immediately
   - Add automated email with appointment booking link

---

### IMPORTANT NUMBERS TO TRACK

| Metric | Target | Good | Excellent |
|--------|--------|------|-----------|
| Cost Per Lead (CPL) | ₹300 | ₹200 | ₹100 |
| Lead Form Submission Rate | 30% | 40% | 50% |
| Pixel Event Match Quality | 6.0 | 7.0 | 8.0+ |
| Lead to Consultation Rate | 10% | 20% | 30% |
| Consultation to Patient Rate | 30% | 50% | 70% |

---

### TROUBLESHOOTING

#### Pixel Not Firing?
- Check browser console for errors
- Verify REACT_APP_META_PIXEL_ID in .env
- Ensure frontend is restarted after adding env variable
- Check Meta Pixel Helper extension

#### Webhook Not Receiving Leads?
- Verify webhook URL is accessible: `curl https://future-weight.preview.emergentagent.com/api/meta/webhook`
- Check verify token matches in both Meta and backend
- Review backend logs for errors
- Test webhook in Meta's Webhooks dashboard

#### Leads Not Storing in Database?
- Check META_PAGE_ACCESS_TOKEN is valid
- Verify MongoDB connection
- Check backend logs for errors
- Test Graph API access token in API Explorer

---

### SUPPORT CONTACTS

**Meta Business Support**: https://business.facebook.com/help
**Meta for Developers**: https://developers.facebook.com/support

**Backend Logs Location**: `/var/log/supervisor/backend.out.log`
**Frontend Logs**: Check browser console

---

### NEXT STEPS AFTER SETUP

1. ✅ Run test ad with ₹100 budget for 2 days
2. ✅ Verify all leads are captured in database
3. ✅ Set up automated WhatsApp response workflow
4. ✅ Create retargeting audience from pixel data
5. ✅ Scale successful ads to ₹1000+/day budget
6. ✅ A/B test different ad creatives and copy

---

**Setup Complete! 🎉**

Your website is now ready to capture high-quality leads from Instagram ads with full tracking and attribution.
