import { Search, X } from "lucide-react";

interface SearchBarProps {
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, placeholder, onChange }: SearchBarProps) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        maxWidth: "460px",
        padding: "10px 14px",
        borderRadius: "10px",
        background: "var(--accent-soft)",
        border: "1px solid var(--line)",
      }}
    >
      <Search size={16} color="var(--muted)" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        style={{
          flex: 1,
          border: "none",
          background: "transparent",
          outline: "none",
          fontSize: "14px",
          color: "var(--ink)",
        }}
      />
      {value && (
        <button
          onClick={() => onChange("")}
          aria-label="Hapus pencarian"
          style={{
            background: "var(--surface)",
            border: "none",
            borderRadius: "9999px",
            width: "22px",
            height: "22px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--ink)",
            cursor: "pointer",
          }}
        >
          <X size={13} />
        </button>
      )}
    </div>
  );
}
