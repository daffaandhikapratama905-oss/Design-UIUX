from pydantic import BaseModel
from typing import List, Optional

class AnalyzeResponse(BaseModel):
    bpm: float
    energy: float
    mood: str
    primary_color: str
    accent_color: str

class TranslateRequest(BaseModel):
    lines: List[str]
    target_lang: str = "id"

class TranslateResponse(BaseModel):
    translated: List[str]
