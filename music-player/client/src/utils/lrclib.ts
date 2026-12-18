export interface LyricLine {
  time: number;
  text: string;
}

interface LyricaTimedLine {
  text: string;
  start_time: number;
}

interface LyricaResponse {
  status: string;
  data?: {
    timed_lyrics?: LyricaTimedLine[];
  };
}

export async function fetchSyncedLyrics(
  title: string,
  artist: string,
): Promise<LyricLine[]> {
  try {
    const params = new URLSearchParams({
      artist,
      song: title,
      timestamps: "true",
    });
    const response = await fetch(`http://127.0.0.1:9999/lyrics/?${params}`);
    if (!response.ok) return [];
    const payload = (await response.json()) as LyricaResponse;
    const timedLyrics = payload.data?.timed_lyrics;
    if (!Array.isArray(timedLyrics)) return [];
    return timedLyrics.map((item) => ({
      time: item.start_time / 1000,
      text: item.text,
    }));
  } catch {
    return [];
  }
}
