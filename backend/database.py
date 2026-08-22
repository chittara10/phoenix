import sqlite3
import os
import json
from datetime import datetime
import hashlib

DB_PATH = os.path.join(os.path.dirname(__file__), "exambridge.db")

def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def hash_password(password: str) -> str:
    return hashlib.sha256(password.encode("utf-8")).hexdigest()

def init_db():
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # Users table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        email TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        created_at TEXT NOT NULL
    )
    """)
    
    # Profiles table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS profiles (
        user_id TEXT PRIMARY KEY,
        full_name TEXT NOT NULL,
        dob TEXT NOT NULL,
        age INTEGER NOT NULL,
        state TEXT NOT NULL,
        city TEXT NOT NULL,
        tenth_year INTEGER,
        tenth_percent REAL,
        twelfth_year INTEGER,
        twelfth_stream TEXT,
        twelfth_percent REAL,
        degree TEXT,
        degree_stream TEXT,
        degree_year INTEGER,
        degree_cgpa REAL,
        current_exam_id TEXT NOT NULL,
        prep_start_date TEXT,
        study_hours_per_day REAL DEFAULT 4.0,
        updated_at TEXT NOT NULL,
        FOREIGN KEY (user_id) REFERENCES users(id)
    )
    """)
    
    # Topic progress table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS topic_progress (
        user_id TEXT NOT NULL,
        topic_id TEXT NOT NULL,
        exam_id TEXT NOT NULL,
        status TEXT NOT NULL, -- NOT_STARTED, STUDIED, CONFIDENT
        confidence INTEGER DEFAULT 0, -- 0=Not started, 1=Studied, 2=Confident
        updated_at TEXT NOT NULL,
        PRIMARY KEY (user_id, topic_id, exam_id),
        FOREIGN KEY (user_id) REFERENCES users(id)
    )
    """)
    
    # Bookmarks table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS bookmarks (
        user_id TEXT NOT NULL,
        exam_id TEXT NOT NULL,
        created_at TEXT NOT NULL,
        PRIMARY KEY (user_id, exam_id),
        FOREIGN KEY (user_id) REFERENCES users(id)
    )
    """)
    
    conn.commit()
    conn.close()

init_db()
