import { useEffect, useState, useMemo } from "react";
import { TopBar } from "./components/TopBar";
import { BentoGrid } from "./components/BentoGrid";
import { PlayerCard } from "./components/PlayerCard";
import { LyricsPanel } from "./components/LyricsPanel";
import { QueueList } from "./components/QueueList";
import { SearchBar } from "./components/SearchBar";
import { DropzoneModal } from "./components/DropzoneModal";
import { NetworkBanner } from "./components/NetworkBanner";
import { AppSkeleton } from "./components/AppSkeleton";
import { useLanguage } from "./hooks/useLanguage";
import { useAudioPlayer } from "./hooks/useAudioPlayer";
import { useLyricsSync } from "./hooks/useLyricsSync";
import { useKeyboardShortcuts } from "./hooks/useKeyboardShortcuts";
import { useOnlineStatus } from "./hooks/useOnlineStatus";
import { loadQueue, saveQueue } from "./utils/db";
import { parseLrc } from "./utils/lrcParser";
import { fetchSyncedLyrics } from "./utils/lrclib";
import type { Track } from "./types/track";

const API_BASE = "http://127.0.0.1:8000/api";

export function App() {
  const { lang, t, toggleLang } = useLanguage();
  const { isOnline, justReconnected } = useOnlineStatus();
  const [tracks, setTracks] = useState<Track[]>([]);
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [showTranslate, setShowTranslate] = useState(false);
  const [isBooting, setIsBooting] = useState(true);
  const [showSkeleton, setShowSkeleton] = useState(true);

  useEffect(() => {
    loadQueue()
      .then((saved) => {
        setTracks(saved);
        if (saved.length > 0) setCurrentId(saved[0].id);
      })
      .finally(() => {
        setIsBooting(false);
        setTimeout(() => setShowSkeleton(false), 300);
      });
  }, []);

  const currentTrack = useMemo(
    () => tracks.find((tr) => tr.id === currentId) ?? null,
    [tracks, currentId],
  );

  useEffect(() => {
    const color = currentTrack?.analysis?.primary_color ?? "#3f3f3c";
    const accent = currentTrack?.analysis?.accent_color ?? "#eaeae6";
    document.documentElement.style.setProperty("--accent", color);
    document.documentElement.style.setProperty("--accent-soft", accent);
  }, [currentTrack]);

  const handleNext = () => {
    if (tracks.length === 0) return;
    const idx = tracks.findIndex((tr) => tr.id === currentId);
    setCurrentId(tracks[(idx + 1) % tracks.length].id);
  };

  const handlePrev = () => {
    if (tracks.length === 0) return;
    const idx = tracks.findIndex((tr) => tr.id === currentId);
    setCurrentId(tracks[(idx - 1 + tracks.length) % tracks.length].id);
  };

  const player = useAudioPlayer(currentTrack, handleNext);
  const activeLyric = useLyricsSync(currentTrack?.lyrics, player.currentTime);
  useKeyboardShortcuts(player.togglePlay, handleNext, handlePrev);

  const handleFiles = async (fileList: FileList) => {
    const files = Array.from(fileList);
    const lrcFile = files.find((f) => f.name.toLowerCase().endsWith(".lrc"));
    const audioFiles = files.filter((f) => f.type.startsWith("audio/"));

    if (lrcFile && currentTrack) {
      const text = await lrcFile.text();
      const parsed = parseLrc(text);
      const updated = tracks.map((tr) =>
        tr.id === currentTrack.id ? { ...tr, lyrics: parsed } : tr,
      );
      setTracks(updated);
      saveQueue(updated);
    }

    for (const file of audioFiles) {
      const cleanName = file.name.replace(/\.[^/.]+$/, "");
      const [artist, title] = cleanName.includes(" - ")
        ? cleanName.split(" - ").map((s) => s.trim())
        : ["Unknown Artist", cleanName];

      const newTrack: Track = {
        id: crypto.randomUUID(),
        title,
        artist,
        album: "Local",
        duration: 0,
        audioBlob: file,
      };

      setTracks((prev) => {
        const next = [...prev, newTrack];
        saveQueue(next);
        return next;
      });
      if (!currentId) setCurrentId(newTrack.id);

      const fd = new FormData();
      fd.append("audio", file);
      fetch(`${API_BASE}/analyze`, { method: "POST", body: fd })
        .then((r) => (r.ok ? r.json() : null))
        .then((analysis) => {
          if (!analysis) return;
          setTracks((prev) => {
            const next = prev.map((tr) =>
              tr.id === newTrack.id ? { ...tr, analysis } : tr,
            );
            saveQueue(next);
            return next;
          });
        })
        .catch(() => {});

      fetchSyncedLyrics(title, artist).then((lyrics) => {
        if (!lyrics.length) return;
        setTracks((prev) => {
          const next = prev.map((tr) =>
            tr.id === newTrack.id ? { ...tr, lyrics } : tr,
          );
          saveQueue(next);
          return next;
        });
      });
    }
  };

  const handleToggleTranslate = async () => {
    const nextState = !showTranslate;
    setShowTranslate(nextState);
    if (!nextState || !currentTrack?.lyrics?.length) return;
    if (currentTrack.lyrics[0].translated) return;

    const lines = currentTrack.lyrics.map((l) => l.text);
    const res = await fetch(`${API_BASE}/translate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lines, target_lang: "id" }),
    });
    if (!res.ok) return;
    const { translated } = await res.json();
    setTracks((prev) => {
      const next = prev.map((tr) =>
        tr.id === currentTrack.id
          ? {
              ...tr,
              lyrics: tr.lyrics?.map((l, i) => ({
                ...l,
                translated: translated[i],
              })),
            }
          : tr,
      );
      saveQueue(next);
      return next;
    });
  };

  const handleYtUrl = async (url: string) => {
    try {
      console.log("1. Mengirim URL ke backend:", url);
      const res = await fetch(`${API_BASE}/yt`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      if (!res.ok) {
        console.error("API /yt error:", res.status, await res.text());
        return;
      }
      const data = await res.json();
      console.log("2. Data dari backend:", data);

      const audioRes = await fetch(data.audioUrl);
      if (!audioRes.ok) {
        console.error("Gagal ambil MP3:", audioRes.status, data.audioUrl);
        return;
      }
      const audioBlob = await audioRes.blob();
      console.log("3. Blob siap:", audioBlob.size);

      const newTrack: Track = {
        id: `${data.id}-${Date.now()}`,
        title: data.title,
        artist: data.artist,
        album: "YouTube",
        duration: data.duration,
        coverUrl: data.coverUrl,
        audioBlob,
      };

      setTracks((prev) => {
        const next = [...prev, newTrack];
        saveQueue(next);
        return next;
      });
      setCurrentId(newTrack.id);
      console.log("4. Lagu masuk queue:", newTrack.title);
    } catch (err) {
      console.error("Error handleYtUrl:", err);
    }
  };

  const filteredTracks = tracks.filter(
    (tr) =>
      tr.title.toLowerCase().includes(search.toLowerCase()) ||
      tr.artist.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <>
      {showSkeleton && <AppSkeleton exiting={!isBooting} />}
      <div
        style={{
          minHeight: "100vh",
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "32px",
          display: "flex",
          flexDirection: "column",
          gap: "28px",
          animation: !isBooting
            ? "contentReveal 280ms var(--ease-out) both"
            : "none",
        }}
      >
        <TopBar
          title={t.appTitle}
          addLabel={t.addMusic}
          onAddClick={() => setModalOpen(true)}
          lang={lang}
          onToggleLang={toggleLang}
          isOnline={isOnline}
        />

        <BentoGrid>
          <PlayerCard
            track={currentTrack}
            isPlaying={player.isPlaying}
            currentTime={player.currentTime}
            duration={player.duration}
            onTogglePlay={player.togglePlay}
            onNext={handleNext}
            onPrev={handlePrev}
            onSeek={player.seek}
          />

          <LyricsPanel
            track={currentTrack}
            title={t.lyricsTitle}
            lyrics={currentTrack?.lyrics}
            activeIndex={activeLyric}
            emptyText={t.noLyrics}
            showTranslate={showTranslate}
            onToggleTranslate={handleToggleTranslate}
            translateLabel={showTranslate ? t.translateOn : t.translateOff}
          />

          <QueueList
            title={t.queueTitle}
            tracks={filteredTracks}
            currentId={currentId ?? undefined}
            emptyText={t.emptyQueue}
            onSelect={setCurrentId}
            onRemove={(id) => {
              const next = tracks.filter((tr) => tr.id !== id);
              setTracks(next);
              saveQueue(next);
              if (currentId === id) setCurrentId(next[0]?.id ?? null);
            }}
          />
        </BentoGrid>

        <SearchBar
          value={search}
          placeholder={t.searchPlaceholder}
          onChange={setSearch}
        />

        <DropzoneModal
          open={modalOpen}
          title={t.dropTitle}
          sub={t.dropSub}
          onClose={() => setModalOpen(false)}
          onFiles={handleFiles}
          onYtUrl={handleYtUrl}
        />

        <NetworkBanner isOnline={isOnline} justReconnected={justReconnected} />
      </div>
    </>
  );
}

export default App;
