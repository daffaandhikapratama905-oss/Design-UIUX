import { get, set, del } from "idb-keyval";
import type { Track } from "../types/track";

const QUEUE_KEY = "music_player_queue";

export async function saveQueue(tracks: Track[]): Promise<void> {
  await set(QUEUE_KEY, tracks);
}

export async function loadQueue(): Promise<Track[]> {
  return (await get<Track[]>(QUEUE_KEY)) ?? [];
}

export async function clearQueue(): Promise<void> {
  await del(QUEUE_KEY);
}
