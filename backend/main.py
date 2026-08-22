import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

load_dotenv(os.path.join(os.path.dirname(os.path.dirname(__file__)), ".env"))

from .database import init_db
from .routers import auth, profile, exams, preparation, recommendations, comparison, eligibility, deadlines, roi, what_if, ai

init_db()

app = FastAPI(
    title="ExamBridge API",
    description="Your preparation can open more than one exam - Intelligent Cross-Exam Mapping Engine",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(profile.router)
app.include_router(exams.router)
app.include_router(preparation.router)
app.include_router(recommendations.router)
app.include_router(comparison.router)
app.include_router(eligibility.router)
app.include_router(deadlines.router)
app.include_router(roi.router)
app.include_router(what_if.router)
app.include_router(ai.router)

@app.get("/")
def root():
    return {
        "name": "ExamBridge API",
        "tagline": "Your preparation can open more than one exam.",
        "status": "online",
        "docs": "/docs"
    }

@app.get("/health")
def health():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("backend.main:app", host="0.0.0.0", port=8000, reload=True)
