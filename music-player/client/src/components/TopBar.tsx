import { Plus, Languages } from "lucide-react";
import type { CSSProperties } from "react";

interface TopBarProps {
  title: string;
  addLabel: string;
  onAddClick: () => void;
  lang: string;
  onToggleLang: () => void;
  isOnline: boolean;
}

const navButton: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "6px",
  padding: "6px 12px",
  borderRadius: "6px",
  border: "none",
  fontSize: "12px",
  fontWeight: 600,
  cursor: "pointer",
  transition: "opacity 150ms ease",
};

export function TopBar({
  title,
  addLabel,
  onAddClick,
  lang,
  onToggleLang,
  isOnline,
}: TopBarProps) {
  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "16px",
        paddingBottom: "16px",
        borderBottom: "1px solid var(--line)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <h1 style={{ margin: 0, fontSize: "18px", fontWeight: 700, letterSpacing: "-0.02em", color: "var(--ink)" }}>
          {title}
        </h1>
        <span
          style={{
            fontSize: "11px",
            fontWeight: 600,
            color: isOnline ? "#047857" : "#be123c",
          }}
        >
          ● {isOnline ? "Online" : "Offline"}
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <button
          onClick={onToggleLang}
          aria-label="Ganti bahasa"
          style={{ ...navButton, background: "var(--accent-soft)", color: "var(--ink)" }}
        >
          <Languages size={14} /> {lang.toUpperCase()}
        </button>
        <button
          onClick={onAddClick}
          style={{ ...navButton, background: "var(--accent)", color: "#fff" }}
        >
          <Plus size={14} /> {addLabel}
        </button>
      </div>
    </header>
  );
}
