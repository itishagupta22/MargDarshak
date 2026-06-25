from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from recommendation_engine import RecommendationEngine
import json

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "DATA"

engine = RecommendationEngine(
    tag_map_path=str(DATA_DIR / "career_tag_map.json"),
    career_dictionary_path=str(DATA_DIR / "career_dictionary.json"),
)


class AssessmentAnswer(BaseModel):
    question_id: str
    option: str


class AssessmentRequest(BaseModel):
    answers: list[AssessmentAnswer]


@app.get("/career-questions")
def get_career_questions():
    with open(DATA_DIR / "career_questions.json", "r", encoding="utf-8") as f:
        return json.load(f)


@app.post("/career-assessment")
def career_assessment(payload: AssessmentRequest):
    answers = [answer.dict() for answer in payload.answers]
    return engine.run(answers)
