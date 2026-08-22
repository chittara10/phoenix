# ExamBridge REST API Contract

## Authentication & User Profile
- `POST /api/register`: Register user account and initialize profile.
- `POST /api/login`: Authenticate and receive session token.
- `GET /api/me`: Get current authenticated user details.
- `GET /api/profile`: Retrieve user academic and preparation profile.
- `POST /api/profile`: Update user profile, recalculate age, and update active exam.

## Exam Catalog & Syllabus
- `GET /api/exams`: List all 20 competitive exams with category/education filters.
- `GET /api/exams/categories`: Get distinct exam categories list.
- `GET /api/exams/{id}`: Detailed information on a specific exam.
- `GET /api/exams/{id}/syllabus`: Hierarchical syllabus with subjects and topics.

## Preparation Progress Tracking
- `GET /api/preparation`: Get preparation completion stats and subject breakdown.
- `POST /api/preparation/topics`: Batch update topic statuses (`NOT_STARTED`, `STUDIED`, `CONFIDENT`).

## Multi-Exam Recommendations & Overlap
- `GET /api/recommendations`: Get ranked multi-exam recommendations for current preparation.
- `GET /api/exams/{id}/comparison`: Compare current exam vs target exam syllabus with covered vs missing topic breakdown and hours.
- `POST /api/eligibility`: Evaluate structured eligibility for a specific exam.

## Leverage & Simulation
- `GET /api/deadlines`: Retrieve calendar of application deadlines and exam dates.
- `GET /api/roi/high-leverage`: Get high-leverage cross-exam topics ranked by multiplier.
- `POST /api/what-if`: Simulate studying specific missing topics and return projected readiness improvements.

## AI Intelligence
- `POST /api/ai/explain`: Produce structured JSON explanation for *Why this exam?*
- `POST /api/ai/compare`: Cross-comparative AI analysis between two exams.
