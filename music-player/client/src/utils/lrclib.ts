import { parseLrc } from "./lrcParser";
import type { LyricLine } from "../types/track";

export async function fetchSyncedLyrics(
  title: string,
  artist: string
): Promise<LyricLine[]> {
  const params = new URLSearchParams({ track_name: title, artist_name: artist });
  const res = await fetch(`https://lrclib.net/api/get?${params.toString()}`);

  if (!res.ok) return [];
  const data = await res.json();

  if (data.syncedLyrics) {
    return parseLrc(data.syncedLyrics);
  }
  if (data.plainLyrics) {
    return data.plainLyrics
      .split("\n")
      .filter((l: string) => l.trim())
      .map((text: string, idx: number) => ({ time: idx * 3, text: text.trim() }));
  }
  return [];
}
