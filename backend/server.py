import logging
import os
import uuid
from contextlib import asynccontextmanager
from datetime import datetime, timezone
from pathlib import Path
from typing import List

from dotenv import load_dotenv
from fastapi import APIRouter, FastAPI
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, ConfigDict, Field
from starlette.middleware.cors import CORSMiddleware

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
)
logger = logging.getLogger(__name__)

# MongoDB connection (fail fast when the database is unavailable)
mongo_client = AsyncIOMotorClient(os.environ["MONGO_URL"], serverSelectionTimeoutMS=2000)
db = mongo_client[os.environ["DB_NAME"]]


@asynccontextmanager
async def lifespan(_app: FastAPI):
    yield
    mongo_client.close()


app = FastAPI(lifespan=lifespan)
api_router = APIRouter(prefix="/api")


# Models
class ContactCreate(BaseModel):
    name: str
    message: str


class ContactResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    message: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


# Routes
@api_router.get("/")
async def root():
    return {"message": "Hello World"}


@api_router.post("/contact", response_model=ContactResponse, status_code=201)
async def submit_contact(data: ContactCreate):
    contact = ContactResponse(name=data.name, message=data.message)
    doc = contact.model_dump()
    doc["created_at"] = doc["created_at"].isoformat()

    # The portfolio sends contact emails directly from the browser via Web3Forms;
    # saving to MongoDB here is best-effort and must not fail the request.
    try:
        await db.contacts.insert_one(doc)
    except Exception as e:
        logger.error("Failed to save contact message: %s", e)

    return contact


@api_router.get("/contact", response_model=List[ContactResponse])
async def get_contacts():
    contacts = await db.contacts.find({}, {"_id": 0}).to_list(1000)
    for contact in contacts:
        if isinstance(contact.get("created_at"), str):
            contact["created_at"] = datetime.fromisoformat(contact["created_at"])
    return contacts


app.include_router(api_router)
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get("CORS_ORIGINS", "*").split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)
