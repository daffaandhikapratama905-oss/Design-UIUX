import type { LyricLine } from "../types/track";

const TIME_REGEX = /\[(\d{2}):(\d{2})(?:\.(\d{2,3}))?\]/g;

export function parseLrc(lrcContent: string): LyricLine[] {
  const lines: LyricLine[] = [];

  for (const rawLine of lrcContent.split("\n")) {
    const text = rawLine.replace(TIME_REGEX, "").trim();
    if (!text) continue;

    TIME_REGEX.lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = TIME_REGEX.exec(rawLine)) !== null) {
      const minutes = parseInt(match[1], 10);
      const seconds = parseInt(match[2], 10);
      const msRaw = match[3] ? parseInt(match[3].padEnd(3, "0"), 10) : 0;
      const time = minutes * 60 + seconds + msRaw / 1000;
      lines.push({ time, text });
    }
  }

  return lines.sort((a, b) => a.time - b.time);
}
