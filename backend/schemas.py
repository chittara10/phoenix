from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any

class RegisterRequest(BaseModel):
    email: str
    password: str
    full_name: str
    current_exam_id: Optional[str] = "ssc-cgl"

class LoginRequest(BaseModel):
    email: str
    password: str

class AuthResponse(BaseModel):
    token: str
    user_id: str
    email: str
    full_name: Optional[str] = None
    has_profile: bool = False

class ProfileRequest(BaseModel):
    full_name: str
    dob: str # YYYY-MM-DD
    state: str
    city: str
    tenth_year: Optional[int] = None
    tenth_percent: Optional[float] = None
    twelfth_year: Optional[int] = None
    twelfth_stream: Optional[str] = None
    twelfth_percent: Optional[float] = None
    degree: Optional[str] = "Bachelor of Science"
    degree_stream: Optional[str] = "Computer Science"
    degree_year: Optional[int] = 2024
    degree_cgpa: Optional[float] = 75.0
    current_exam_id: str = "ssc-cgl"
    prep_start_date: Optional[str] = "2026-01-01"
    study_hours_per_day: float = 4.0

class ProfileResponse(BaseModel):
    user_id: str
    full_name: str
    dob: str
    age: int
    state: str
    city: str
    tenth_year: Optional[int] = None
    tenth_percent: Optional[float] = None
    twelfth_year: Optional[int] = None
    twelfth_stream: Optional[str] = None
    twelfth_percent: Optional[float] = None
    degree: Optional[str] = None
    degree_stream: Optional[str] = None
    degree_year: Optional[int] = None
    degree_cgpa: Optional[float] = None
    current_exam_id: str
    current_exam_name: Optional[str] = None
    prep_start_date: Optional[str] = None
    study_hours_per_day: float
    updated_at: str

class TopicUpdateItem(BaseModel):
    topic_id: str
    status: str # NOT_STARTED, STUDIED, CONFIDENT
    confidence: Optional[int] = 0

class TopicBatchUpdateRequest(BaseModel):
    exam_id: str
    topics: List[TopicUpdateItem]

class EligibilityCheckRequest(BaseModel):
    exam_id: str
    dob: Optional[str] = None
    degree: Optional[str] = None
    degree_stream: Optional[str] = None
    degree_percentage: Optional[float] = None
    twelfth_percentage: Optional[float] = None
    tenth_percentage: Optional[float] = None

class WhatIfRequest(BaseModel):
    target_topic_ids: List[str]
    additional_study_hours: Optional[float] = 20.0

class AIExplainRequest(BaseModel):
    target_exam_id: str
    custom_question: Optional[str] = None

class AICompareRequest(BaseModel):
    exam_id_1: str
    exam_id_2: str
