export type Mood = "chill" | "energetic" | "hype" | "sad";

export interface AudioAnalysis {
  bpm: number;
  energy: number;
  mood: Mood;
  primary_color: string;
  accent_color: string;
}

export interface LyricLine {
  time: number; // detik
  text: string;
  translated?: string;
}

export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number;
  audioBlob: Blob;
  coverUrl?: string;
  lyrics?: LyricLine[];
  analysis?: {
    primary_color?: string;
    accent_color?: string;
    bpm?: number;
    mood?: string;
  };
}

