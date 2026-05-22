from fastapi import FastAPI
from app.services.gemini_service import get_ai_response
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "message": "AI Chatbot API Running"
    }

@app.post("/chat")
def chat(prompt: str):

    response = get_ai_response(prompt)

    return {
        "response": response
    }