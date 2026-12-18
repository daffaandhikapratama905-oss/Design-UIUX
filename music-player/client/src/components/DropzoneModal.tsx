import { useState, type DragEvent } from "react";
import { Upload, X } from "lucide-react";

interface DropzoneModalProps {
  open: boolean;
  title: string;
  sub: string;
  onClose: () => void;
  onFiles: (files: FileList) => void;
  onYtUrl: (url: string) => void;
}

export function DropzoneModal({
  open,
  title,
  sub,
  onClose,
  onFiles,
  onYtUrl,
}: DropzoneModalProps) {
  const [dragging, setDragging] = useState(false);
  const [ytUrl, setYtUrl] = useState("");

  if (!open) return null;

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    if (e.dataTransfer.files.length > 0) {
      onFiles(e.dataTransfer.files);
      onClose();
    }
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 40,
        background: "rgba(31, 27, 29, 0.35)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        animation: "contentReveal 180ms var(--ease-out) both",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        style={{
          width: "100%",
          maxWidth: "420px",
          background: "var(--surface)",
          border: `1.5px dashed ${dragging ? "var(--accent)" : "var(--line)"}`,
          borderRadius: "10px",
          padding: "28px",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          transition: "border-color 150ms ease",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3 style={{ margin: 0, fontSize: "16px", fontWeight: 700, color: "var(--ink)" }}>{title}</h3>
          <button
            onClick={onClose}
            aria-label="Tutup"
            style={{ background: "transparent", border: "none", color: "var(--muted)", cursor: "pointer", padding: "4px" }}
          >
            <X size={18} />
          </button>
        </div>

        <label
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
            padding: "28px 16px",
            borderTop: "1px solid var(--line)",
            borderBottom: "1px solid var(--line)",
            cursor: "pointer",
            textAlign: "center",
          }}
        >
          <Upload size={22} color="var(--accent)" />
          <span style={{ fontSize: "13px", color: "var(--muted)" }}>{sub}</span>
          <input
            type="file"
            multiple
            accept="audio/*,.lrc"
            style={{ display: "none" }}
            onChange={(e) => {
              if (e.target.files?.length) {
                onFiles(e.target.files);
                onClose();
              }
            }}
          />
        </label>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!ytUrl.trim()) return;
            onYtUrl(ytUrl.trim());
            setYtUrl("");
            onClose();
          }}
          style={{ display: "flex", gap: "8px" }}
        >
          <input
            value={ytUrl}
            onChange={(e) => setYtUrl(e.target.value)}
            placeholder="Tempel link YouTube..."
            style={{
              flex: 1,
              padding: "8px 10px",
              borderRadius: "6px",
              border: "1px solid var(--line)",
              background: "transparent",
              color: "var(--ink)",
              fontSize: "13px",
              outline: "none",
            }}
          />
          <button
            type="submit"
            style={{
              padding: "8px 12px",
              borderRadius: "6px",
              border: "none",
              background: "var(--accent)",
              color: "#fff",
              fontSize: "12px",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Tambah
          </button>
        </form>
      </div>
    </div>
  );
}
