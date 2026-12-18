import os
import yt_dlp
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from routers import analyze, translate
from fastapi import HTTPException

app = FastAPI(title="Music Player API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

os.makedirs("downloads", exist_ok=True)
app.mount("/downloads", StaticFiles(directory="downloads"), name="downloads")

app.include_router(analyze.router, prefix="/api", tags=["Analyze"])
app.include_router(translate.router, prefix="/api", tags=["Translate"])

class YtRequest(BaseModel):
    url: str

@app.get("/")
def health_check():
    return {"status": "ok"}

@app.post("/api/yt")
async def download_from_yt(req: YtRequest):
    opts = {
        "format": "bestaudio/best",
        "outtmpl": "downloads/%(id)s.%(ext)s",
        "postprocessors": [{"key": "FFmpegExtractAudio", "preferredcodec": "mp3"}],
        "quiet": True,
    }
    try:
        with yt_dlp.YoutubeDL(opts) as ydl:
            info = ydl.extract_info(req.url, download=True)
            return {
                "id": info["id"],
                "title": info.get("title", "Unknown"),
                "artist": info.get("uploader", "Unknown Artist"),
                "duration": info.get("duration", 0),
                "coverUrl": info.get("thumbnail"),
                "audioUrl": f"http://127.0.0.1:8000/downloads/{info['id']}.mp3",
            }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
