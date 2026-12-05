"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { PROJECTS } from "@/constants";

const notes = [
  "A meter reading becomes a customer statement. Open MeterIQ to explore the billing interface, or trace the forecasting fix in the shared repository.",
  "Seven independent models cover different kidney outcomes. The evaluation keeps three patient cohorts separate.",
  "Two staff members can review competing claims for one item. A PostgreSQL integration test checks that only one approval succeeds.",
  "Packaging declarations pass through OCR and validation rules. Reviewers can inspect the evidence for a flagged label.",
];

export function Gallery() {
  const [index, setIndex] = useState(0);
  const project = PROJECTS[index];
  return (
    <section className="gallery" aria-label="Project design notes">
      <div className="gallery-inner">
        <div className="gallery-header">
          <small>Design notes</small>
          <div className="gallery-controls">
            <button
              onClick={() =>
                setIndex((index + PROJECTS.length - 1) % PROJECTS.length)
              }
              aria-label="Previous design note"
            >
              ←
            </button>
            <button
              onClick={() => setIndex((index + 1) % PROJECTS.length)}
              aria-label="Next design note"
            >
              →
            </button>
          </div>
        </div>
        <div className="gallery-slide" key={project.title} aria-live="polite">
          <Image
            src={project.image}
            alt={project.imageAlt}
            width={720}
            height={350}
          />
          <div>
            <small>{String(index + 1).padStart(2, "0")} / 04</small>
            <h3>{project.title}</h3>
            <p>{notes[index]}</p>
            <a href={"#" + project.title.toLowerCase()}>Project details ↗</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactCard({ children }: { children: React.ReactNode }) {
  const card = useRef<HTMLDivElement>(null);
  return (
    <div
      className="contact-card"
      ref={card}
      onPointerMove={(e) => {
        if (
          e.pointerType !== "mouse" ||
          !matchMedia("(prefers-reduced-motion: no-preference)").matches ||
          document.documentElement.dataset.motion === "off"
        )
          return;
        const bounds = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - bounds.left) / bounds.width - 0.5,
          y = (e.clientY - bounds.top) / bounds.height - 0.5;
        card.current?.style.setProperty("--tilt-x", y * -8 + "deg");
        card.current?.style.setProperty("--tilt-y", x * 8 + "deg");
      }}
      onPointerLeave={() => {
        card.current?.style.removeProperty("--tilt-x");
        card.current?.style.removeProperty("--tilt-y");
      }}
    >
      {children}
    </div>
  );
}

export function MotionSwitch() {
  const [paused, setPaused] = useState(false);
  return (
    <button
      className="motion-switch"
      aria-pressed={paused}
      onClick={() => {
        document.documentElement.dataset.motion = paused ? "on" : "off";
        setPaused(!paused);
      }}
    >
      {paused ? "Enable motion" : "Pause motion"}
    </button>
  );
}
