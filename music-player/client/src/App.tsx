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
const DEFAULT_ACCENT = "#3f3f3c";
const DEFAULT_ACCENT_SOFT = "#eaeae6";

interface YouTubeTrackResponse {
  id: string;
  title: string;
  artist: string;
  duration: number;
  coverUrl?: string;
  audioUrl: string;
}

interface ParsedTrackMeta {
  artist: string;
  title: string;
}

function parseYouTubeMetadata(rawTitle: string, fallbackArtist: string): ParsedTrackMeta {
  const withoutPipe = rawTitle.split("|")[0];
  const cleaned = withoutPipe
    .replace(/\(.*?\)|\[.*?\]/g, "")
    .replace(/official\s*(music\s*)?video|lyric(s)?|audio|mv|cover/gi, "")
    .trim();

  if (!cleaned.includes(" - ")) {
    return { artist: fallbackArtist, title: cleaned };
  }

  const [left, right] = cleaned.split(" - ").map((part) => part.trim());
  // Jika judul YouTube formatnya "Judul - Artis" (contoh: "1000X - Ghea Indrawari")
  return { artist: left, title: right };
}


function parseLocalFilename(filename: string): ParsedTrackMeta {
  const cleanName = filename.replace(/\.[^/.]+$/, "");
  if (!cleanName.includes(" - ")) {
    return { artist: "Unknown Artist", title: cleanName };
  }
  const [artist, title] = cleanName.split(" - ").map((part) => part.trim());
  return { artist, title };
}

async function requestYouTubeDownload(url: string): Promise<YouTubeTrackResponse> {
  const response = await fetch(`${API_BASE}/yt`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url }),
  });
  if (!response.ok) {
    throw new Error(`API /yt failed with status ${response.status}`);
  }
  return response.json() as Promise<YouTubeTrackResponse>;
}

async function fetchAudioBlob(audioUrl: string): Promise<Blob> {
  const response = await fetch(audioUrl);
  if (!response.ok) {
    throw new Error(`Failed to fetch audio from ${audioUrl}`);
  }
  return response.blob();
}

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
      .then((savedTracks) => {
        setTracks(savedTracks);
        if (savedTracks.length > 0) setCurrentId(savedTracks[0].id);
      })
      .finally(() => {
        setIsBooting(false);
        setTimeout(() => setShowSkeleton(false), 300);
      });
  }, []);

  const currentTrack = useMemo(
    () => tracks.find((track) => track.id === currentId) ?? null,
    [tracks, currentId],
  );

  useEffect(() => {
    const color = currentTrack?.analysis?.primary_color ?? DEFAULT_ACCENT;
    const accent = currentTrack?.analysis?.accent_color ?? DEFAULT_ACCENT_SOFT;
    document.documentElement.style.setProperty("--accent", color);
    document.documentElement.style.setProperty("--accent-soft", accent);
  }, [currentTrack]);

  const updateTrack = (trackId: string, patch: Partial<Track>): void => {
    setTracks((previousTracks) => {
      const nextTracks = previousTracks.map((track) =>
        track.id === trackId ? { ...track, ...patch } : track,
      );
      saveQueue(nextTracks);
      return nextTracks;
    });
  };

  const attachSyncedLyrics = async (
    trackId: string,
    title: string,
    artist: string,
  ): Promise<void> => {
    let lyrics = await fetchSyncedLyrics(title, artist);
    if (!lyrics.length) {
      lyrics = await fetchSyncedLyrics(artist, title);
    }
    if (!lyrics.length) return;
    updateTrack(trackId, { lyrics });
  };


  const handleNext = (): void => {
    if (tracks.length === 0) return;
    const currentIndex = tracks.findIndex((track) => track.id === currentId);
    setCurrentId(tracks[(currentIndex + 1) % tracks.length].id);
  };

  const handlePrev = (): void => {
    if (tracks.length === 0) return;
    const currentIndex = tracks.findIndex((track) => track.id === currentId);
    setCurrentId(tracks[(currentIndex - 1 + tracks.length) % tracks.length].id);
  };

  const player = useAudioPlayer(currentTrack, handleNext);
  const activeLyric = useLyricsSync(currentTrack?.lyrics, player.currentTime);
  useKeyboardShortcuts(player.togglePlay, handleNext, handlePrev);

  const handleFiles = async (fileList: FileList): Promise<void> => {
    const files = Array.from(fileList);
    const lrcFile = files.find((file) => file.name.toLowerCase().endsWith(".lrc"));
    if (lrcFile && currentTrack) {
      const text = await lrcFile.text();
      updateTrack(currentTrack.id, { lyrics: parseLrc(text) });
    }
    const audioFiles = files.filter((file) => file.type.startsWith("audio/"));
    for (const file of audioFiles) {
      const { artist, title } = parseLocalFilename(file.name);
      const newTrack: Track = {
        id: crypto.randomUUID(),
        title,
        artist,
        album: "Local",
        duration: 0,
        audioBlob: file,
      };
      setTracks((previousTracks) => {
        const nextTracks = [...previousTracks, newTrack];
        saveQueue(nextTracks);
        return nextTracks;
      });
      if (!currentId) setCurrentId(newTrack.id);
      const formData = new FormData();
      formData.append("audio", file);
      fetch(`${API_BASE}/analyze`, { method: "POST", body: formData })
        .then((response) => (response.ok ? response.json() : null))
        .then((analysis) => {
          if (analysis) updateTrack(newTrack.id, { analysis });
        })
        .catch(() => {});
      void attachSyncedLyrics(newTrack.id, title, artist);
    }
  };

  const handleToggleTranslate = async (): Promise<void> => {
    const nextState = !showTranslate;
    setShowTranslate(nextState);
    if (!nextState || !currentTrack?.lyrics?.length) return;
    if (currentTrack.lyrics[0].translated) return;
    const response = await fetch(`${API_BASE}/translate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        lines: currentTrack.lyrics.map((line) => line.text),
        target_lang: "id",
      }),
    });
    if (!response.ok) return;
    const { translated } = (await response.json()) as { translated: string[] };
    const translatedLyrics = currentTrack.lyrics.map((line, index) => ({
      ...line,
      translated: translated[index],
    }));
    updateTrack(currentTrack.id, { lyrics: translatedLyrics });
  };

  const handleYtUrl = async (url: string): Promise<void> => {
    try {
      const data = await requestYouTubeDownload(url);
      const audioBlob = await fetchAudioBlob(data.audioUrl);
      const { artist, title } = parseYouTubeMetadata(data.title, data.artist);
      const newTrack: Track = {
        id: `${data.id}-${Date.now()}`,
        title: data.title,
        artist: data.artist,
        album: "YouTube",
        duration: data.duration,
        coverUrl: data.coverUrl,
        audioBlob,
      };
      setTracks((previousTracks) => {
        const nextTracks = [...previousTracks, newTrack];
        saveQueue(nextTracks);
        return nextTracks;
      });
      setCurrentId(newTrack.id);
      await attachSyncedLyrics(newTrack.id, title, artist);
    } catch (err) {
      console.error("YouTube import failed:", err);
    }
  };

  const handleRemoveTrack = (id: string): void => {
    const nextTracks = tracks.filter((track) => track.id !== id);
    setTracks(nextTracks);
    saveQueue(nextTracks);
    if (currentId === id) setCurrentId(nextTracks[0]?.id ?? null);
  };

  const filteredTracks = tracks.filter(
    (track) =>
      track.title.toLowerCase().includes(search.toLowerCase()) ||
      track.artist.toLowerCase().includes(search.toLowerCase()),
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
          animation: !isBooting ? "contentReveal 280ms var(--ease-out) both" : "none",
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
            onRemove={handleRemoveTrack}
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