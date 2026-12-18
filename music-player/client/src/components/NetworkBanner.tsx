import { Wifi, WifiOff } from "lucide-react";

interface NetworkBannerProps {
  isOnline: boolean;
  justReconnected: boolean;
}

export function NetworkBanner({
  isOnline,
  justReconnected,
}: NetworkBannerProps) {
  if (isOnline && !justReconnected) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: "20px",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 50,
        padding: "8px 16px",
        borderRadius: "8px",
        background: isOnline ? "#047857" : "var(--ink)",
        color: "#fff",
        fontSize: "12px",
        fontWeight: 600,
        display: "flex",
        alignItems: "center",
        gap: "8px",
        animation: "contentReveal 200ms var(--ease-out) both",
      }}
    >
      {isOnline ? <Wifi size={14} /> : <WifiOff size={14} />}
      <span>
        {isOnline
          ? "Kembali online dan terhubung jaringan"
          : "Mode offline — lirik otomatis & terjemahan dijeda"}
      </span>
    </div>
  );
}
