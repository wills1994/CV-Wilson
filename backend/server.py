import logging
import os
import secrets
import time
import uuid
from collections import deque
from contextlib import asynccontextmanager
from datetime import datetime, timezone
from pathlib import Path
from typing import Deque, Dict, List, Optional

from dotenv import load_dotenv
from fastapi import APIRouter, FastAPI, Header, HTTPException, Request
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, ConfigDict, Field, field_validator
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

ADMIN_TOKEN = os.environ.get("ADMIN_TOKEN", "").strip()
RATE_LIMIT_MAX_REQUESTS = int(os.environ.get("CONTACT_RATE_LIMIT", "5"))
RATE_LIMIT_WINDOW_SECONDS = int(os.environ.get("CONTACT_RATE_WINDOW_SECONDS", "600"))
CORS_ORIGINS = [
    origin.strip()
    for origin in os.environ.get("CORS_ORIGINS", "http://localhost:3000").split(",")
    if origin.strip()
]

# In-memory sliding-window rate limiter (per process, per client IP).
_rate_limit_store: Dict[str, Deque[float]] = {}


def enforce_rate_limit(key: str) -> None:
    now = time.monotonic()
    window = RATE_LIMIT_WINDOW_SECONDS
    entries = _rate_limit_store.get(key)
    if entries is None:
        entries = deque()
        _rate_limit_store[key] = entries

    while entries and now - entries[0] > window:
        entries.popleft()

    if len(entries) >= RATE_LIMIT_MAX_REQUESTS:
        raise HTTPException(
            status_code=429,
            detail="Too many requests. Please try again later.",
        )
    entries.append(now)

    # Opportunistically prune stale IPs so the store does not grow unbounded.
    if len(_rate_limit_store) > 10000:
        stale = [
            ip
            for ip, timestamps in _rate_limit_store.items()
            if not timestamps or now - timestamps[-1] > window
        ]
        for ip in stale:
            _rate_limit_store.pop(ip, None)


@asynccontextmanager
async def lifespan(_app: FastAPI):
    yield
    mongo_client.close()


# Interactive API docs are disabled to reduce the exposed attack surface.
app = FastAPI(
    lifespan=lifespan,
    docs_url=None,
    redoc_url=None,
    openapi_url=None,
)
api_router = APIRouter(prefix="/api")


@app.middleware("http")
async def add_security_headers(request: Request, call_next):
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["Referrer-Policy"] = "no-referrer"
    response.headers["Permissions-Policy"] = "geolocation=(), microphone=(), camera=()"
    response.headers["Content-Security-Policy"] = "default-src 'none'; frame-ancestors 'none'"
    response.headers["Cache-Control"] = "no-store"
    return response


# Models
class ContactCreate(BaseModel):
    model_config = ConfigDict(extra="forbid")

    name: str = Field(min_length=2, max_length=80)
    message: str = Field(min_length=10, max_length=2000)

    @field_validator("name", "message", mode="before")
    @classmethod
    def normalize_text(cls, value, info):
        if not isinstance(value, str):
            raise ValueError("Must be a string")
        value = value.strip()
        if info.field_name == "name":
            if any(ord(ch) < 32 or ord(ch) == 127 for ch in value):
                raise ValueError("Name contains invalid control characters")
        elif any(
            (ord(ch) < 32 and ch not in "\n\r\t") or ord(ch) == 127 for ch in value
        ):
            raise ValueError("Message contains invalid control characters")
        return value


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
async def submit_contact(data: ContactCreate, request: Request):
    client_host = request.client.host if request.client else "unknown"
    enforce_rate_limit(client_host)

    contact = ContactResponse(name=data.name, message=data.message)
    doc = contact.model_dump()
    doc["created_at"] = doc["created_at"].isoformat()

    # The portfolio sends contact emails directly from the browser via Web3Forms;
    # saving to MongoDB here is best-effort and must not fail the request.
    try:
        await db.contacts.insert_one(doc)
    except Exception as e:
        logger.error("Failed to save contact message: %s", type(e).__name__)

    return contact


@api_router.get("/contact", response_model=List[ContactResponse])
async def get_contacts(
    x_admin_token: Optional[str] = Header(default=None, alias="X-Admin-Token"),
):
    # Admin-only endpoint: disabled by default unless ADMIN_TOKEN is configured.
    if (
        not ADMIN_TOKEN
        or not x_admin_token
        or not secrets.compare_digest(
            x_admin_token.encode("utf-8"), ADMIN_TOKEN.encode("utf-8")
        )
    ):
        raise HTTPException(status_code=404, detail="Not found")

    contacts = await db.contacts.find({}, {"_id": 0}).to_list(1000)
    for contact in contacts:
        if isinstance(contact.get("created_at"), str):
            contact["created_at"] = datetime.fromisoformat(contact["created_at"])
    return contacts


app.include_router(api_router)
app.add_middleware(
    CORSMiddleware,
    allow_credentials=False,
    allow_origins=CORS_ORIGINS,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "X-Admin-Token"],
)
