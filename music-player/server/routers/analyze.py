import os
import tempfile
from fastapi import APIRouter, UploadFile, File, Form
from typing import Optional
from schemas.response import AnalyzeResponse
from services.audio_service import analyze_audio
from services.color_service import extract_colors

router = APIRouter()

@router.post("/analyze", response_model=AnalyzeResponse)
async def analyze_track(
    audio: UploadFile = File(...),
    cover: Optional[UploadFile] = File(None),
):
    suffix = os.path.splitext(audio.filename or ".mp3")[1]
    with tempfile.NamedTemporaryFile(delete=False, suffix=suffix) as tmp:
        tmp.write(await audio.read())
        tmp_path = tmp.name

    try:
        audio_info = analyze_audio(tmp_path)
    finally:
        if os.path.exists(tmp_path):
            os.remove(tmp_path)

    colors = {"primary_color": "#f48fb1", "accent_color": "#f8bbd0"}
    if cover is not None:
        cover_bytes = await cover.read()
        if cover_bytes:
            colors = extract_colors(cover_bytes)

    return AnalyzeResponse(**audio_info, **colors)
