from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from database import get_connection

app = FastAPI(title="ScholarConnect API")

# Vite may use either port when the default port is already occupied.
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    message: str


@app.get("/")
def home():
    return {"message": "Welcome to ScholarConnect Backend!"}


@app.get("/health")
def health():
    return {"status": "Backend is running successfully"}


@app.post("/api/scholarbot/chat")
def scholarbot_chat(request: ChatRequest):
    return {
        "answer": f"Your question is: {request.message}. ScholarConnect backend received your message successfully!",
        "sources": [],
        "isDemo": False,
    }


@app.get("/api/scholarships")
def get_scholarships():
    connection = get_connection()
    try:
        cursor = connection.cursor()
        cursor.execute("SELECT * FROM scholarships")
        scholarships = cursor.fetchall()
        return {
            "total": len(scholarships),
            "scholarships": [dict(item) for item in scholarships],
        }
    finally:
        connection.close()
