"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import type { TimelineEvent } from "@/lib/schema";
import { useUiStore } from "@/lib/ui-store";

type PlayControlProps = {
  landmarks: TimelineEvent[];
  year: number;
  onYear: (y: number) => void;
};

export function PlayControl({ landmarks, year, onYear }: PlayControlProps) {
  const playing = useUiStore((s) => s.playing);
  const setPlaying = useUiStore((s) => s.setPlaying);
  const indexRef = useRef(0);

  useEffect(() => {
    if (!playing || landmarks.length === 0) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const advance = () => {
      indexRef.current = (indexRef.current + 1) % landmarks.length;
      onYear(landmarks[indexRef.current].start);
    };

    if (prefersReduced) {
      advance();
      setPlaying(false);
      return;
    }

    const id = window.setInterval(advance, 2400);
    return () => window.clearInterval(id);
  }, [landmarks, onYear, playing, setPlaying]);

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={() => {
        if (!playing) {
          const idx = landmarks.findIndex((l) => l.start >= year);
          indexRef.current = idx >= 0 ? idx : 0;
          onYear(landmarks[indexRef.current]?.start ?? year);
        }
        setPlaying(!playing);
      }}
    >
      {playing ? "Pause play" : "Play landmarks"}
    </Button>
  );
}