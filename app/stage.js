"use client";

import { useEffect, useRef, useState } from "react";

function parseMusic(rawUrl) {
  const url = (rawUrl || "").trim();
  if (!url) return { type: "none", url: "" };

  const yt = url.match(/(?:[?&]v=|youtu\.be\/|embed\/|shorts\/)([A-Za-z0-9_-]{11})/);
  if (yt) return { type: "youtube", id: yt[1], url };

  const sp = url.match(/spotify\.com\/(?:intl-[a-zA-Z-]+\/)?(track|album|playlist)\/([A-Za-z0-9]+)/);
  if (sp) {
    return {
      type: "spotify",
      embed: `https://open.spotify.com/embed/${sp[1]}/${sp[2]}?utm_source=generator&theme=0`,
    };
  }

  if (url.includes("soundcloud.com/")) {
    return {
      type: "soundcloud",
      embed: `https://w.soundcloud.com/player/?url=${encodeURIComponent(url)}&color=%23d9385a&auto_play=true`,
    };
  }

  return { type: "audio", url };
}

export default function Stage({ title, musicUrl, children }) {
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [status, setStatus] = useState("Fita pronta ♥");
  const [volume, setVolume] = useState(85);

  const audioRef = useRef(null);
  const ytRef = useRef(null);
  const wantPlayRef = useRef(false);
  const music = parseMusic(musicUrl);

  useEffect(() => {
    if (music.type !== "youtube") return;

    const initPlayer = () => {
      if (!window.YT?.Player || ytRef.current) return;
      ytRef.current = new window.YT.Player("yt-player", {
        width: "220",
        height: "124",
        videoId: music.id,
        playerVars: {
          controls: 0,
          loop: 1,
          playlist: music.id,
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: (e) => {
            e.target.setVolume(85);
            if (wantPlayRef.current) {
              e.target.unMute();
              e.target.playVideo();
            }
          },
          onStateChange: (e) => {
            if (e.data === 1) {
              setPlaying(true);
              setStatus("Tocando nossa música ♪");
            } else if (e.data === 2) {
              setPlaying(false);
              setStatus("Música pausada");
            } else if (e.data === 0) {
              e.target.playVideo();
            }
          },
          onError: () => setStatus("Erro no vídeo do YouTube"),
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      window.onYouTubeIframeAPIReady = initPlayer;
      if (!document.getElementById("yt-api-script")) {
        const s = document.createElement("script");
        s.id = "yt-api-script";
        s.src = "https://www.youtube.com/iframe_api";
        document.head.appendChild(s);
      }
    }

    return () => {
      ytRef.current?.destroy?.();
      ytRef.current = null;
    };
  }, [music.type, music.id]);

  function handleOpen() {
    setOpened(true);
    wantPlayRef.current = true;

    if (music.type === "audio" && audioRef.current) {
      audioRef.current.volume = volume / 100;
      audioRef.current.play().catch(() => setStatus("Toque no play ♪"));
    } else if (music.type === "youtube") {
      if (ytRef.current?.playVideo) {
        ytRef.current.unMute();
        ytRef.current.setVolume(volume);
        ytRef.current.playVideo();
      } else {
        setStatus("Carregando fita...");
      }
    }
  }

  function togglePlay() {
    if (music.type === "audio" && audioRef.current) {
      audioRef.current.paused ? audioRef.current.play() : audioRef.current.pause();
    } else if (music.type === "youtube" && ytRef.current?.getPlayerState) {
      ytRef.current.getPlayerState() === 1
        ? ytRef.current.pauseVideo()
        : ytRef.current.playVideo();
    }
  }

  function handleVolume(e) {
    const val = Number(e.target.value);
    setVolume(val);
    if (audioRef.current) audioRef.current.volume = val / 100;
    ytRef.current?.setVolume?.(val);
  }

  return (
    <>
      <div className={`splash-overlay ${opened ? "hidden" : ""}`}>
        <div className="splash-note">
          <div className="mono-tag" style={{ marginBottom: "0.9rem" }}>
            bristol • fita k7 • lado a
          </div>
          <h1
            className="skins-logo"
            style={{ fontSize: "clamp(2.5rem, 8vw, 3.7rem)", marginBottom: "0.5rem" }}
          >
            {title}
          </h1>
          <div className="hand-sub" style={{ marginBottom: "1.2rem" }}>
            &ldquo;você é a única coisa que faz sentido.&rdquo;
          </div>
          <p style={{ color: "var(--muted)", fontSize: "0.95rem", lineHeight: 1.6, marginBottom: "1.9rem" }}>
            Coloque os fones ou aumente o volume. Tem uma foto nossa, algumas verdades escritas na parede e a nossa música tocando de fundo.
          </p>
          <button type="button" className="btn" onClick={handleOpen}>
            ▶ dar play &amp; abrir a carta
          </button>
        </div>
      </div>

      <main className={`main-stage ${opened ? "revealed" : ""}`}>{children}</main>

      {(music.type === "youtube" || music.type === "audio") && (
        <div className={`mixtape-bar ${playing ? "playing" : ""}`}>
          <button type="button" className="play-btn" onClick={togglePlay} aria-label="Play ou Pause">
            {playing ? "❚❚" : "▶"}
          </button>
          <div style={{ minWidth: 125, maxWidth: 210 }}>
            <div className="mono-tag" style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span>MIXTAPE • LADO A</span>
              <span className="eq-bars">
                <span />
                <span />
                <span />
              </span>
            </div>
            <div style={{ fontSize: "0.75rem", color: "var(--muted)" }}>{status}</div>
          </div>
          <input type="range" min="0" max="100" value={volume} onChange={handleVolume} aria-label="Volume" />
        </div>
      )}

      {music.type === "audio" && (
        <audio
          ref={audioRef}
          src={music.url}
          loop
          onPlaying={() => {
            setPlaying(true);
            setStatus("Tocando nossa música ♪");
          }}
          onPause={() => {
            setPlaying(false);
            setStatus("Pausado");
          }}
        />
      )}

      {music.type === "youtube" && (
        <div className="yt-keeper">
          <div id="yt-player" />
        </div>
      )}

      {opened && (music.type === "spotify" || music.type === "soundcloud") && (
        <div className="embed-dock">
          <iframe src={music.embed} width="100%" height="90" frameBorder="0" allow="autoplay; encrypted-media" />
        </div>
      )}
    </>
  );
}
