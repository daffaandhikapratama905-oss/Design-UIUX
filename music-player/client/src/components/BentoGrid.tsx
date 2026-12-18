import type { ReactNode } from "react";

export function BentoGrid({ children }: { children: ReactNode }) {
  return (
    <main
      style={{
        display: "grid",
        gridTemplateColumns: "auto 1fr 320px",
        gap: "32px",
        alignItems: "start",
        width: "100%",
        overflow: "hidden",
      }}
    >
      {children}
    </main>
  );
}
