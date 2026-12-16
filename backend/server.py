from fastapi import FastAPI, APIRouter, BackgroundTasks
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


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


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

# Contact form models
class ContactCreate(BaseModel):
    name: str
    message: str

class ContactResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    message: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

# Email sending utilities
def _build_contact_html(name: str, message: str) -> str:
    return f"""
        <html>
        <body style="font-family: 'Segoe UI', Arial, sans-serif; background-color: #f4f4f5; padding: 30px;">
            <div style="max-width: 560px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.06);">
                <div style="background-color: #09090b; padding: 24px 30px;">
                    <h2 style="color: #10b981; margin: 0; font-size: 18px;">New Contact Message</h2>
                </div>
                <div style="padding: 30px;">
                    <p style="color: #52525b; font-size: 14px; margin: 0 0 20px;">You received a new message from your portfolio website.</p>
                    <table style="width: 100%; border-collapse: collapse;">
                        <tr>
                            <td style="padding: 10px 0; color: #71717a; font-size: 13px; border-bottom: 1px solid #f4f4f5; width: 80px;">Name</td>
                            <td style="padding: 10px 0; color: #18181b; font-size: 14px; font-weight: 500; border-bottom: 1px solid #f4f4f5;">{name}</td>
                        </tr>
                    </table>
                    <div style="margin-top: 20px; padding: 16px; background-color: #fafafa; border-radius: 8px; border-left: 3px solid #10b981;">
                        <p style="color: #71717a; font-size: 12px; margin: 0 0 6px; text-transform: uppercase; letter-spacing: 0.5px;">Message</p>
                        <p style="color: #27272a; font-size: 14px; margin: 0; line-height: 1.6; white-space: pre-wrap;">{message}</p>
                    </div>
                </div>
            </div>
        </body>
        </html>
        """


def _send_via_resend(name: str, message: str):
    import json
    import urllib.request

    api_key = os.environ['RESEND_API_KEY']
    recipient = os.environ['CONTACT_EMAIL']
    sender = os.environ.get('RESEND_FROM', 'Portfolio Contact <onboarding@resend.dev>')
    payload = {
        "from": sender,
        "to": [recipient],
        "subject": f"Portfolio Contact: {name}",
        "html": _build_contact_html(name, message),
    }
    req = urllib.request.Request(
        "https://api.resend.com/emails",
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        body = resp.read().decode("utf-8", errors="replace")
        logger.info(f"Contact email sent via Resend from {name}: {body[:200]}")


def _send_via_gmail_oauth(name: str, message: str):
    import base64
    import json
    import urllib.parse
    import urllib.request

    client_id = os.environ['GMAIL_OAUTH_CLIENT_ID']
    client_secret = os.environ['GMAIL_OAUTH_CLIENT_SECRET']
    refresh_token = os.environ['GMAIL_OAUTH_REFRESH_TOKEN']
    gmail_user = os.environ['GMAIL_USER']
    recipient = os.environ['CONTACT_EMAIL']

    token_data = urllib.parse.urlencode({
        "client_id": client_id,
        "client_secret": client_secret,
        "refresh_token": refresh_token,
        "grant_type": "refresh_token",
    }).encode("utf-8")
    token_req = urllib.request.Request(
        "https://oauth2.googleapis.com/token",
        data=token_data,
        headers={"Content-Type": "application/x-www-form-urlencoded"},
        method="POST",
    )
    with urllib.request.urlopen(token_req, timeout=30) as resp:
        access_token = json.loads(resp.read().decode("utf-8"))["access_token"]

    msg = MIMEMultipart('alternative')
    msg['From'] = gmail_user
    msg['To'] = recipient
    msg['Subject'] = f"Portfolio Contact: {name}"
    msg.attach(MIMEText(_build_contact_html(name, message), 'html'))

    raw = base64.urlsafe_b64encode(msg.as_bytes()).decode("ascii")
    send_req = urllib.request.Request(
        "https://gmail.googleapis.com/gmail/v1/users/me/messages/send",
        data=json.dumps({"raw": raw}).encode("utf-8"),
        headers={
            "Authorization": f"Bearer {access_token}",
            "Content-Type": "application/json",
        },
        method="POST",
    )
    with urllib.request.urlopen(send_req, timeout=30) as resp:
        body = resp.read().decode("utf-8", errors="replace")
        logger.info(f"Contact email sent via Gmail API from {name}: {body[:200]}")


def _send_via_gmail_smtp(name: str, message: str):
    gmail_user = os.environ['GMAIL_USER']
    gmail_password = os.environ['GMAIL_APP_PASSWORD']
    recipient = os.environ['CONTACT_EMAIL']

    msg = MIMEMultipart('alternative')
    msg['From'] = gmail_user
    msg['To'] = recipient
    msg['Subject'] = f"Portfolio Contact: {name}"
    msg.attach(MIMEText(_build_contact_html(name, message), 'html'))

    with smtplib.SMTP_SSL('smtp.gmail.com', 465, timeout=30) as server:
        server.login(gmail_user, gmail_password)
        server.sendmail(gmail_user, recipient, msg.as_string())

    logger.info(f"Contact email sent via Gmail SMTP from {name}")


def send_contact_email(name: str, message: str):
    """Send email notification for a new contact form submission.

    Provider priority:
      1. Resend API (RESEND_API_KEY)
      2. Gmail API via OAuth refresh token (GMAIL_OAUTH_CLIENT_ID/SECRET/REFRESH_TOKEN)
      3. Gmail SMTP app password (GMAIL_APP_PASSWORD)
    """
    if not os.environ.get('CONTACT_EMAIL'):
        logger.warning("CONTACT_EMAIL not configured, skipping email send")
        return

    try:
        if os.environ.get('RESEND_API_KEY'):
            _send_via_resend(name, message)
        elif all(os.environ.get(k) for k in (
            'GMAIL_OAUTH_CLIENT_ID', 'GMAIL_OAUTH_CLIENT_SECRET', 'GMAIL_OAUTH_REFRESH_TOKEN'
        )):
            _send_via_gmail_oauth(name, message)
        elif os.environ.get('GMAIL_USER') and os.environ.get('GMAIL_APP_PASSWORD'):
            _send_via_gmail_smtp(name, message)
        else:
            logger.warning("No email provider configured, skipping email send")
    except Exception as e:
        logger.error(f"Failed to send contact email: {type(e).__name__}: {e}")

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks

# Contact form endpoints
@api_router.post("/contact", response_model=ContactResponse, status_code=201)
async def submit_contact(data: ContactCreate, background_tasks: BackgroundTasks):
    contact = ContactResponse(name=data.name, message=data.message)
    doc = contact.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()

    # Send email in background so response is fast (independent of DB availability)
    background_tasks.add_task(send_contact_email, data.name, data.message)

    try:
        await db.contacts.insert_one(doc)
    except Exception as e:
        # Do not fail the submission if MongoDB is unavailable; email still goes out
        logger.error(f"Failed to save contact message: {e}")

    return contact

@api_router.get("/contact", response_model=List[ContactResponse])
async def get_contacts():
    contacts = await db.contacts.find({}, {"_id": 0}).to_list(1000)
    for c in contacts:
        if isinstance(c.get('created_at'), str):
            c['created_at'] = datetime.fromisoformat(c['created_at'])
    return contacts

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