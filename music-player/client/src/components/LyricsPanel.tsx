import type { LyricLine, Track } from "../types/track";

interface LyricsPanelProps {
  track: Track | null;
  title: string;
  lyrics?: LyricLine[];
  activeIndex: number;
  emptyText: string;
  showTranslate: boolean;
  onToggleTranslate: () => void;
  translateLabel: string;
}

export function LyricsPanel({
  track,
  title,
  lyrics,
  activeIndex,
  emptyText,
  showTranslate,
  onToggleTranslate,
  translateLabel,
}: LyricsPanelProps) {
  return (
    <section style={{ display: "flex", flexDirection: "column", gap: "20px", minWidth: 0 }}>
      <div style={{ paddingBottom: "16px", borderBottom: "1px solid var(--line)" }}>
        <h2 style={{ margin: 0, fontSize: "32px", fontWeight: 800, letterSpacing: "-0.03em", color: "var(--ink)" }}>
          {track ? track.title : "Belum ada lagu"}
        </h2>
        <p style={{ margin: "4px 0 0", fontSize: "15px", color: "var(--muted)" }}>
          {track ? track.artist : "Pilih atau tambahkan lagu untuk mulai memutar"}
        </p>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: "12px", fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
          {title}
        </span>
        <button
          onClick={onToggleTranslate}
          style={{
            padding: "5px 10px",
            borderRadius: "6px",
            border: "none",
            background: "var(--accent-soft)",
            color: "var(--ink)",
            fontSize: "12px",
            fontWeight: 600,
            cursor: "pointer",
            transition: "opacity 150ms ease",
          }}
        >
          {translateLabel}
        </button>
      </div>

      {!lyrics || lyrics.length === 0 ? (
        <p style={{ margin: 0, fontSize: "14px", color: "var(--muted)" }}>{emptyText}</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", maxHeight: "360px", overflowY: "auto" }}>
          {lyrics.map((line, index) => {
            const isActive = index === activeIndex;
            return (
              <div
                key={`${line.time}-${index}`}
                style={{
                  transition: "color 150ms ease, opacity 150ms ease",
                  opacity: isActive ? 1 : 0.45,
                  color: isActive ? "var(--ink)" : "var(--muted)",
                  fontWeight: isActive ? 700 : 400,
                }}
              >
                <div style={{ fontSize: isActive ? "16px" : "15px" }}>{line.text}</div>
                {showTranslate && line.translated && (
                  <div style={{ fontSize: "12px", color: "var(--muted)", marginTop: "2px" }}>
                    {line.translated}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
