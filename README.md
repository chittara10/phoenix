# ExamBridge (MVP)

> **"Your preparation can open more than one exam."**

ExamBridge is a full-stack platform that maps syllabus overlap across 20 Indian competitive exams, tracks student preparation progress, verifies structured eligibility, highlights high-leverage cross-exam topics, and recommends parallel exam opportunities with explainable AI rationale.

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- Python 3.10+
- Node.js 18+ and npm

### 2. Backend Setup
```bash
python -m uvicorn backend.main:app --reload --port 8000
```
Backend API will be running at `http://localhost:8000` (Docs: `http://localhost:8000/docs`).

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Frontend Web App will be running at `http://localhost:3000`.

---

## 🎯 Supported 20 Indian Competitive Exams
- **SSC**: SSC CGL, SSC CHSL, SSC MTS, SSC CPO
- **Railways**: RRB NTPC, RRB Group D
- **Banking**: IBPS PO, IBPS Clerk, SBI PO, SBI Clerk
- **Regulatory Bodies**: RBI Grade B, NABARD Grade A, SEBI Grade A
- **Defence**: UPSC CDS, UPSC CAPF (AC)
- **Civil Services**: UPSC CSE
- **Teaching**: CTET, UGC NET
- **Engineering & Management**: GATE (General Aptitude), CAT
