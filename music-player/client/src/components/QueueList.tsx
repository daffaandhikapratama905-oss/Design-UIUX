import { Trash2 } from "lucide-react";
import type { Track } from "../types/track";

interface QueueListProps {
  title: string;
  tracks: Track[];
  currentId?: string;
  emptyText: string;
  onSelect: (id: string) => void;
  onRemove: (id: string) => void;
}

export function QueueList({
  title,
  tracks,
  currentId,
  emptyText,
  onSelect,
  onRemove,
}: QueueListProps) {
  return (
    <aside style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
      <h3 style={{ margin: 0, fontSize: "20px", fontWeight: 800, letterSpacing: "-0.02em", color: "var(--ink)" }}>
        {title}
      </h3>

      {tracks.length === 0 ? (
        <p style={{ margin: 0, fontSize: "14px", color: "var(--muted)" }}>{emptyText}</p>
      ) : (
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
          {tracks.map((track) => {
            const isActive = track.id === currentId;
            return (
              <li
                key={track.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "12px",
                  padding: "10px 12px",
                  borderRadius: "8px",
                  border: isActive ? "1.5px solid var(--accent)" : "1px solid var(--line)",
                  background: isActive ? "var(--surface)" : "transparent",
                  transition: "border-color 150ms ease, background 150ms ease",
                }}
              >
                <button
                  onClick={() => onSelect(track.id)}
                  style={{
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    textAlign: "left",
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                    minWidth: 0,
                  }}
                >
                  <div
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "6px",
                      background: "var(--accent-soft)",
                      color: "var(--muted)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "14px",
                      flexShrink: 0,
                    }}
                  >
                    ♪
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: "14px",
                        fontWeight: isActive ? 700 : 500,
                        color: "var(--ink)",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {track.title}
                    </div>
                    <div style={{ fontSize: "12px", color: "var(--muted)" }}>{track.artist}</div>
                  </div>
                </button>
                <button
                  onClick={() => onRemove(track.id)}
                  aria-label={`Hapus ${track.title}`}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "var(--muted)",
                    cursor: "pointer",
                    padding: "4px",
                  }}
                >
                  <Trash2 size={15} />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </aside>
  );
}
