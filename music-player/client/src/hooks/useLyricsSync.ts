import { useMemo } from "react";
import type { LyricLine } from "../types/track";

export function useLyricsSync(lyrics: LyricLine[] | undefined, currentTime: number) {
  return useMemo(() => {
    if (!lyrics || lyrics.length === 0) return -1;
    let active = 0;
    for (let i = 0; i < lyrics.length; i++) {
      if (currentTime >= lyrics[i].time) active = i;
      else break;
    }
    return active;
  }, [lyrics, currentTime]);
}
