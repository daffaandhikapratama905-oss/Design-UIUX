import librosa
import numpy as np

def analyze_audio(file_path: str) -> dict:
    # Baca 30 detik pertama saja biar prosesnya kilat
    y, sr = librosa.load(file_path, duration=30.0)
    tempo, _ = librosa.beat.beat_track(y=y, sr=sr)
    bpm = float(np.atleast_1d(tempo)[0])

    rms = librosa.feature.rms(y=y)
    energy = float(np.mean(rms))
    # Normalisasi kasar energy ke 0.0 - 1.0
    energy_norm = min(1.0, max(0.0, energy * 4.0))

    if bpm >= 120 and energy_norm >= 0.45:
        mood = "hype"
    elif bpm >= 100 and energy_norm >= 0.3:
        mood = "energetic"
    elif bpm < 85 and energy_norm < 0.25:
        mood = "sad"
    else:
        mood = "chill"

    return {"bpm": round(bpm, 1), "energy": round(energy_norm, 2), "mood": mood}
