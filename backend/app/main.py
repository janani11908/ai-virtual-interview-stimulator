from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import get_settings
from app.database.base import Base
from app.database.connection import engine
from app.models import Answer, Interview, Question, Result, User
from app.routes import auth, interviews, nlp, questions, results
from sqlalchemy.orm import Session

settings = get_settings()

@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        seed_questions(db)
    finally:
        db.close()
    yield


app = FastAPI(
    title="AI Virtual Interview Simulator",
    version="1.0.0",
    lifespan=lifespan,
    description=(
        "Backend for interview practice. NLP features are rule-based keyword matching "
        "and TF-IDF/cosine similarity, not a guarantee of answer correctness."
    ),
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(questions.router)
app.include_router(interviews.router)
app.include_router(nlp.router)
app.include_router(results.router)


def seed_questions(db: Session) -> None:
    if db.query(Question).first():
        return
    questions = [
        Question(category="Technical", difficulty="easy", question_text="What is a Python variable?", expected_keywords=["python", "variable", "value"]),
        Question(category="Technical", difficulty="easy", question_text="Explain a Python function.", expected_keywords=["function", "parameters", "return", "reuse"]),
        Question(category="Technical", difficulty="medium", question_text="What is an API and how is it used?", expected_keywords=["api", "interface", "endpoint", "request", "response"]),
        Question(category="Technical", difficulty="medium", question_text="Explain SQL database joins.", expected_keywords=["sql", "database", "join", "tables", "data"]),
        Question(category="Technical", difficulty="medium", question_text="What is inheritance in object-oriented programming?", expected_keywords=["inheritance", "class", "reuse", "base", "derived"]),
        Question(category="HR", difficulty="easy", question_text="Tell me about yourself.", expected_keywords=["experience", "skills", "education", "goal"]),
        Question(category="HR", difficulty="medium", question_text="Describe a challenge you solved.", expected_keywords=["challenge", "action", "result", "team"]),
        Question(category="HR", difficulty="medium", question_text="Why do you want this role?", expected_keywords=["role", "skills", "company", "growth"]),
    ]
    db.add_all(questions)
    db.commit()


from app.database.connection import SessionLocal


@app.get("/api/health")
def health():
    return {"status": "ok", "service": "ai-virtual-interview-simulator"}
