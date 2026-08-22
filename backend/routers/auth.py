import uuid
from datetime import datetime
from fastapi import APIRouter, HTTPException, Depends, Header
from ..database import get_db_connection, hash_password
from ..schemas import RegisterRequest, LoginRequest, AuthResponse

router = APIRouter(prefix="/api", tags=["Auth"])

@router.post("/register", response_model=AuthResponse)
def register(req: RegisterRequest):
    conn = get_db_connection()
    cursor = conn.cursor()
    
    cursor.execute("SELECT id FROM users WHERE email = ?", (req.email,))
    if cursor.fetchone():
        conn.close()
        raise HTTPException(status_code=400, detail="User with this email already exists")

    user_id = str(uuid.uuid4())
    now = datetime.utcnow().isoformat()
    pwd_hash = hash_password(req.password)

    cursor.execute(
        "INSERT INTO users (id, email, password_hash, created_at) VALUES (?, ?, ?, ?)",
        (user_id, req.email, pwd_hash, now)
    )

    cursor.execute(
        """
        INSERT INTO profiles (
            user_id, full_name, dob, age, state, city,
            tenth_year, tenth_percent, twelfth_year, twelfth_stream, twelfth_percent,
            degree, degree_stream, degree_year, degree_cgpa,
            current_exam_id, prep_start_date, study_hours_per_day, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """,
        (
            user_id, req.full_name, "2002-05-15", 24, "Delhi", "New Delhi",
            2018, 88.5, 2020, "Science", 85.0,
            "Bachelor of Technology", "Computer Science", 2024, 78.0,
            req.current_exam_id or "ssc-cgl", "2026-01-01", 5.0, now
        )
    )
    conn.commit()
    conn.close()

    token = f"exambridge-token-{user_id}"
    return AuthResponse(
        token=token,
        user_id=user_id,
        email=req.email,
        full_name=req.full_name,
        has_profile=True
    )

@router.post("/login", response_model=AuthResponse)
def login(req: LoginRequest):
    conn = get_db_connection()
    cursor = conn.cursor()
    pwd_hash = hash_password(req.password)

    cursor.execute(
        "SELECT id, email FROM users WHERE email = ? AND password_hash = ?",
        (req.email, pwd_hash)
    )
    user = cursor.fetchone()
    if not user:
        conn.close()
        raise HTTPException(status_code=401, detail="Invalid email or password")

    user_id = user["id"]
    cursor.execute("SELECT full_name FROM profiles WHERE user_id = ?", (user_id,))
    profile = cursor.fetchone()
    full_name = profile["full_name"] if profile else "Student"
    conn.close()

    return AuthResponse(
        token=f"exambridge-token-{user_id}",
        user_id=user_id,
        email=user["email"],
        full_name=full_name,
        has_profile=bool(profile)
    )

@router.get("/me")
def get_current_user(authorization: str = Header(None)):
    user_id = None
    if authorization and authorization.startswith("Bearer "):
        token = authorization.replace("Bearer ", "")
        if token.startswith("exambridge-token-"):
            user_id = token.replace("exambridge-token-", "")

    conn = get_db_connection()
    cursor = conn.cursor()
    if user_id:
        cursor.execute("SELECT id, email FROM users WHERE id = ?", (user_id,))
        user = cursor.fetchone()
        if user:
            cursor.execute("SELECT * FROM profiles WHERE user_id = ?", (user_id,))
            prof = cursor.fetchone()
            conn.close()
            return {
                "user_id": user["id"],
                "email": user["email"],
                "profile": dict(prof) if prof else None
            }

    cursor.execute("SELECT id, email FROM users LIMIT 1")
    first_user = cursor.fetchone()
    conn.close()
    if first_user:
        return {"user_id": first_user["id"], "email": first_user["email"], "is_guest": True}
    return {"user_id": "guest-user", "email": "guest@exambridge.ai", "is_guest": True}