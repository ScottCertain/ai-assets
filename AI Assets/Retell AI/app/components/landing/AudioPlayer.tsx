"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { WaveBars } from "./WaveBars";

interface Props {
  src: string;
  duration: string;
}

/**
 * Plays an audio file from /public/audio/. Fails soft if the file is missing
 * (currently the case for all three placeholder recordings) — the button
 * still renders but click does nothing visible.
 */
export function AudioPlayer({ src, duration }: Props) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onEnd = () => setPlaying(false);
    audio.addEventListener("ended", onEnd);
    return () => audio.removeEventListener("ended", onEnd);
  }, []);

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().then(
        () => setPlaying(true),
        () => {
          // Audio file probably missing — fail soft.
          setPlaying(false);
        },
      );
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="group flex w-full items-center gap-3 rounded-lg bg-secondary/50 p-3.5 text-left transition-colors hover:bg-secondary"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-transform group-hover:scale-105">
        {playing ? (
          <Pause className="h-4 w-4" fill="currentColor" />
        ) : (
          <Play className="ml-0.5 h-4 w-4" fill="currentColor" />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-sm font-medium text-foreground">Listen to call</div>
        <div className="text-xs text-muted-foreground">{duration}</div>
      </div>
      <WaveBars playing={playing} />
      <audio ref={audioRef} src={src} preload="none" />
    </button>
  );
}
