# ExamBridge - Product & Technical Specification

**Tagline**: *"Your preparation can open more than one exam."*

## 1. Problem Statement
Competitive-exam aspirants in India traditionally prepare in silos for only one or two exams (e.g. SSC CGL or IBPS PO). However, massive syllabus overlap exists across 20+ major government and competitive recruitment examinations. Aspirants lack clarity on:
- Which other exams match their existing preparation
- The exact quantitative and topic-level syllabus overlap percentage
- Which specific missing topics they must cover
- Estimated additional preparation hours required
- Structured eligibility verification (age bounds, educational qualifications, streams)
- Live application deadlines and exam dates

## 2. Core Value Proposition
ExamBridge serves as an intelligent cross-exam preparation transfer engine that analyzes a student's profile, tracks topic-level confidence, calculates explainable recommendation scores, highlights high-leverage topics, and provides structured AI rationales for parallel exam opportunities.

## 3. Supported 20 Indian Competitive Exams
1. **UPSC CSE** - Civil Services
2. **UPSC CDS** - Defence
3. **UPSC CAPF** - Defence
4. **SSC CGL** - Staff Selection Commission
5. **SSC CHSL** - Staff Selection Commission
6. **SSC MTS** - Staff Selection Commission
7. **SSC CPO** - Staff Selection Commission
8. **RRB NTPC** - Railways
9. **RRB Group D** - Railways
10. **IBPS PO** - Banking
11. **IBPS Clerk** - Banking
12. **SBI PO** - Banking
13. **SBI Clerk** - Banking
14. **RBI Grade B** - Financial Regulatory
15. **NABARD Grade A** - Financial Regulatory
16. **SEBI Grade A** - Financial Regulatory
17. **CTET** - Teaching
18. **UGC NET** - Teaching
19. **GATE** - Engineering (General Aptitude)
20. **CAT** - Management

## 4. Key Architectural Modules
- **Profile & Eligibility Engine**: Verifies exact criteria (age from DOB, degree, stream, CGPA percentage) against verified exam requirements.
- **Syllabus Overlap Engine**: Canonical topic mapping across quantitative, reasoning, english, general awareness, and specialized domain sections.
- **Explainable Multi-Factor Recommendation System**: Transparent scoring combining overlap %, readiness points, eligibility factor, and effort penalty.
- **High-Leverage Topic ROI Engine**: Calculates multi-exam coverage multipliers for maximum study efficiency.
- **What-If Sandbox Simulator**: Real-time simulation of studying targeted missing topics to visualize unlocked exam opportunities.
- **AI Career Advisor**: Structured JSON rationale explaining *Why this exam?* with zero date/criteria hallucinations and graceful fallback.
