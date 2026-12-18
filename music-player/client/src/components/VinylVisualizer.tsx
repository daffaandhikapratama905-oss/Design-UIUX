export function VinylVisualizer({ coverUrl, isPlaying }: { coverUrl?: string; isPlaying: boolean }) {
  return (
    <div className={`w-28 h-28 rounded-full border-4 overflow-hidden shadow-md shrink-0 ${isPlaying ? "animate-spin-slow" : "animate-spin-paused"}`} style={{ borderColor: "var(--accent-soft)" }}>
      {coverUrl ? (
        <img src={coverUrl} alt="cover" className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-2xl font-bold" style={{ background: "var(--accent-soft)", color: "var(--accent-primary)" }}>
          ♪
        </div>
      )}
    </div>
  );
}
