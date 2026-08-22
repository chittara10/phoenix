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
    conn.commit()
    conn.close()

    token = f"exambridge-token-{user_id}"
    return AuthResponse(
        token=token,
        user_id=user_id,
        email=req.email,
        full_name=req.full_name,
        has_profile=False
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
    cursor.execute("SELECT full_name, dob FROM profiles WHERE user_id = ?", (user_id,))
    profile = cursor.fetchone()
    has_profile = bool(profile and profile["dob"] and profile["full_name"])
    full_name = profile["full_name"] if profile and profile["full_name"] else "Student"
    conn.close()

    return AuthResponse(
        token=f"exambridge-token-{user_id}",
        user_id=user_id,
        email=user["email"],
        full_name=full_name,
        has_profile=has_profile
    )

@router.get("/me")
def get_current_user(authorization: str = Header(None)):
    user_id = None
    if authorization and authorization.startswith("Bearer "):
        token = authorization.replace("Bearer ", "")
        if token.startswith("exambridge-token-"):
            user_id = token.replace("exambridge-token-", "")

    if not user_id:
        raise HTTPException(status_code=401, detail="Authentication required")

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT id, email FROM users WHERE id = ?", (user_id,))
    user = cursor.fetchone()
    if not user:
        conn.close()
        raise HTTPException(status_code=401, detail="User not found")

    cursor.execute("SELECT * FROM profiles WHERE user_id = ?", (user_id,))
    prof = cursor.fetchone()
    conn.close()

    return {
        "user_id": user["id"],
        "email": user["email"],
        "has_profile": bool(prof and prof["dob"] and prof["full_name"]),
        "profile": dict(prof) if prof else None
    }
