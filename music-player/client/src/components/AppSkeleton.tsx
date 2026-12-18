import type { CSSProperties } from "react";

const hairline: CSSProperties = {
  borderBottom: "1px solid var(--line)",
};

function Bone({
  width,
  height,
  radius = "4px",
  delay = "0ms",
}: {
  width: string;
  height: string;
  radius?: string;
  delay?: string;
}) {
  return (
    <div
      style={{
        width,
        height,
        borderRadius: radius,
        background: "var(--accent-soft)",
        willChange: "filter, opacity, transform",
        animation: `blurFocus 1.8s cubic-bezier(0.455, 0.03, 0.515, 0.955) ${delay} infinite`,
      }}
    />
  );
}

export function AppSkeleton({ exiting = false }: { exiting?: boolean }) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 50,
        background: "var(--surface)",
        pointerEvents: exiting ? "none" : "auto",
        opacity: exiting ? 0 : 1,
        filter: exiting ? "blur(4px)" : "blur(0px)",
        transition:
          "opacity 280ms var(--ease-out), filter 280ms var(--ease-out)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "32px",
          display: "flex",
          flexDirection: "column",
          gap: "28px",
        }}
      >
        {/* TopBar */}
        <div
          style={{
            ...hairline,
            paddingBottom: "16px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Bone width="140px" height="20px" />
          <div style={{ display: "flex", gap: "8px" }}>
            <Bone width="56px" height="30px" delay="60ms" />
            <Bone width="104px" height="30px" delay="120ms" />
          </div>
        </div>

        {/* 3-Column Bento Layout: Vinyl | Tengah | Playlist */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "auto 1fr 320px",
            gap: "32px",
            alignItems: "start",
            overflow: "hidden",
          }}
        >
          {/* Vinyl Sleeve Skeleton */}
            <div style={{ width: "260px", display: "flex", flexDirection: "column", gap: "20px" }}>
                    <Bone width="176px" height="176px" radius="10px" delay="40ms" />
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "240px" }}>
                    <Bone width="124px" height="36px" delay="80ms" />
                    <Bone width="100%" height="6px" radius="9999px" delay="120ms" />
                </div>
            </div>


          {/* Tengah: Judul & Lirik */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ ...hairline, paddingBottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <Bone width="55%" height="34px" delay="60ms" />
              <Bone width="30%" height="16px" delay="100ms" />
            </div>
            {["78%", "52%", "85%", "64%", "72%"].map((w, i) => (
              <Bone key={i} width={w} height="16px" delay={`${120 + i * 45}ms`} />
            ))}
          </div>

          {/* Kanan: Playlist */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <Bone width="96px" height="22px" delay="60ms" />
            {[0, 1, 2, 3].map((i) => (
              <Bone key={i} width="100%" height="58px" radius="8px" delay={`${100 + i * 50}ms`} />
            ))}
          </div>
        </div>

        {/* SearchBar */}
        <Bone width="460px" height="42px" radius="10px" delay="140ms" />
      </div>
    </div>
  );
}
