"use client";

import { useEffect, useRef, type PropsWithChildren } from "react";

// Map each sticky chapter's available scroll distance to a local progress value.
export function Stage({ children, kind }: PropsWithChildren<{ kind: string }>) {
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const motion = matchMedia(
      "(prefers-reduced-motion: no-preference) and (min-width: 761px) and (min-height: 581px)",
    );
    let frame = 0;
    let visible = false;
    const draw = () => {
      frame = 0;
      const bounds = el.getBoundingClientRect();
      const progress = Math.max(
        0,
        Math.min(1, -bounds.top / Math.max(1, bounds.height - innerHeight)),
      );
      el.style.setProperty("--progress", String(progress));
    };
    const schedule = () => {
      if (visible && motion.matches && !frame)
        frame = requestAnimationFrame(draw);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observer.observe(el);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, []);
  return (
    <section ref={section} className={`stage ${kind}`}>
      <div className="pin">{children}</div>
    </section>
  );
}
