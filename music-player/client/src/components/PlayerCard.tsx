import { Play, Pause, SkipBack, SkipForward } from "lucide-react";
import type { CSSProperties } from "react";
import type { Track } from "../types/track";

interface PlayerCardProps {
  track: Track | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
  onSeek: (time: number) => void;
}

const controlButton: CSSProperties = {
  background: "var(--accent-soft)",
  border: "none",
  borderRadius: "8px",
  color: "var(--ink)",
  cursor: "pointer",
  width: "36px",
  height: "36px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  transition: "opacity 150ms ease",
};

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function PlayerCard({
  track,
  isPlaying,
  currentTime,
  duration,
  onTogglePlay,
  onNext,
  onPrev,
  onSeek,
}: PlayerCardProps) {
  const coverUrl = track?.coverUrl;

  return (
    <section
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        width: "260px",
      }}
    >
      {/* Sleeve Kotak + Piringan Vinyl Slide Keluar */}
      <div
        style={{
          position: "relative",
          width: "176px",
          height: "176px",
        }}
      >
        {/* Piringan Vinyl di belakang sleeve */}
        <div
          style={{
            position: "absolute",
            top: "8px",
            left: "8px",
            width: "160px",
            height: "160px",
            borderRadius: "9999px",
            transform: isPlaying ? "translateX(76px)" : "translateX(12px)",
            transition: "transform 480ms cubic-bezier(0.215, 0.61, 0.355, 1)",
            willChange: "transform",
          }}
        >
          {/* Layer putar terpisah biar slide & spin nggak nabrak */}
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "9999px",
              overflow: "hidden",
              position: "relative",
              background: coverUrl
                ? `url(${coverUrl}) center/cover no-repeat`
                : "conic-gradient(from 0deg, #1b1b1a, #3a3a37, #151514, #4a4a45, #1b1b1a)",
              border: "1px solid var(--line)",
              animation: "spinVinyl 8s linear infinite",
              animationPlayState: isPlaying ? "running" : "paused",
              willChange: "transform",
            }}
          >
            {/* Tekstur alur vinyl */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "9999px",
                background:
                  "repeating-radial-gradient(circle, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1px, transparent 2px, transparent 5px)",
                pointerEvents: "none",
              }}
            />
            {/* Label tengah */}
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: "48px",
                height: "48px",
                borderRadius: "9999px",
                background: "var(--accent)",
                border: "2px solid var(--surface)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "9999px",
                  background: "var(--surface)",
                }}
              />
            </div>
          </div>
        </div>

        {/* Sleeve kotak depan (cover lagu / netral) */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            width: "176px",
            height: "176px",
            borderRadius: "10px",
            border: "1px solid var(--line)",
            background: coverUrl
              ? `url(${coverUrl}) center/cover no-repeat`
              : "var(--accent-soft)",
            overflow: "hidden",
            display: "flex",
            alignItems: "flex-end",
            padding: "12px",
            boxSizing: "border-box",
          }}
        >
          {!coverUrl && (
            <span
              style={{
                fontSize: "11px",
                fontWeight: 700,
                color: "var(--muted)",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              No Cover
            </span>
          )}
        </div>
      </div>

      {/* Kontrol Putar */}
      <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "240px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <button onClick={onPrev} aria-label="Sebelumnya" style={controlButton}>
            <SkipBack size={16} strokeWidth={2} />
          </button>
          <button
            onClick={onTogglePlay}
            aria-label={isPlaying ? "Jeda" : "Putar"}
            style={{ ...controlButton, background: "var(--accent)", color: "#fff" }}
          >
            {isPlaying ? <Pause size={16} strokeWidth={2} /> : <Play size={16} strokeWidth={2} />}
          </button>
          <button onClick={onNext} aria-label="Berikutnya" style={controlButton}>
            <SkipForward size={16} strokeWidth={2} />
          </button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          <input
            type="range"
            min={0}
            max={duration || 100}
            value={currentTime}
            onChange={(e) => onSeek(Number(e.target.value))}
            aria-label="Progres lagu"
            style={{ width: "100%", accentColor: "var(--accent)", cursor: "pointer" }}
          />
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "var(--muted)" }}>
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
