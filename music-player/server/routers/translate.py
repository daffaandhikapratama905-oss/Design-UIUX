from fastapi import APIRouter
from schemas.response import TranslateRequest, TranslateResponse
from services.translate_service import translate_lyrics

router = APIRouter()

@router.post("/translate", response_model=TranslateResponse)
async def translate_lines(payload: TranslateRequest):
    translated = translate_lyrics(payload.lines, payload.target_lang)
    return TranslateResponse(translated=translated)
