"use client";

import { MotionConfig, useReducedMotion } from "framer-motion";
import { createContext, useContext, useEffect, useRef, useState, type PropsWithChildren } from "react";

const MotionContext = createContext({ enabled: false, reduced: false, paused: false, toggle: () => {} });

export function MotionProvider({ children }: PropsWithChildren) {
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion() === true;
  return (
    <MotionContext.Provider value={{ enabled: !paused && !reduced, reduced, paused, toggle: () => setPaused(value => !value) }}>
      <MotionConfig reducedMotion={!paused && !reduced ? "never" : "always"}>{children}</MotionConfig>
    </MotionContext.Provider>
  );
}

export const usePortfolioMotion = () => useContext(MotionContext);

export function MotionToggle() {
  const { reduced, paused, toggle } = usePortfolioMotion();
  if (reduced) return null;
  return (
    <button type="button" className="rounded-lg border border-purple-400/40 px-3 py-1 text-sm" aria-pressed={paused} onClick={toggle}>
      {paused ? "Play motion" : "Pause motion"}
    </button>
  );
}

export function MotionVideo({ src, className, eager = false }: { src: string; className?: string; eager?: boolean }) {
  const { enabled, reduced } = usePortfolioMotion();
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || !enabled) return;
    if (eager) {
      if (!video.hasAttribute("src")) video.src = src;
      void video.play().catch(() => {});
      return () => video.pause();
    }
    const playback = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        video.pause();
        return;
      }
      if (!video.hasAttribute("src")) video.src = src;
      void video.play().catch(() => {});
    });
    playback.observe(video);
    return () => {
      playback.disconnect();
      video.pause();
    };
  }, [eager, enabled, src]);
  return <video ref={ref} className={className} muted loop playsInline preload="none" hidden={reduced} aria-hidden="true" />;
}
