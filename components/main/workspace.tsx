"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  VscFiles,
  VscGitMerge,
  VscSearch,
  VscSourceControl,
  VscTerminal,
} from "react-icons/vsc";
import { PROFILE, PROJECTS } from "@/constants";

const destinations = [
  { name: "About Yashit", href: "#about-me" },
  ...PROJECTS.map((p) => ({
    name: p.title,
    href: "#" + p.title.toLowerCase(),
  })),
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
  { name: "Résumé (PDF)", href: PROFILE.resume },
];

export function Workspace() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const openSearch = () => {
    setQuery("");
    dialog.current?.showModal();
  };
  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else openSearch();
      }
    };
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);
  const results = destinations.filter((d) =>
    d.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <div className="editor">
        <header className="editor-bar">
          <span className="lights" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="window-name">Portfolio</span>
          <button className="search" onClick={openSearch}>
            <VscSearch /> Search portfolio <kbd>⌘ K</kbd>
          </button>
          <a
            className="avatar"
            href={PROFILE.github}
            aria-label="Yashit on GitHub"
          >
            YA
          </a>
        </header>
        <div className="panes">
          <nav className="rail" aria-label="Workspace shortcuts">
            <a href="#projects" aria-label="Projects">
              <VscFiles />
            </a>
            <button onClick={openSearch} aria-label="Search">
              <VscSearch />
            </button>
            <a href={PROFILE.github} aria-label="GitHub">
              <VscSourceControl />
            </a>
          </nav>
          <nav className="tree" aria-label="File explorer">
            <small>Explorer</small>
            <strong>⌄ &nbsp; PORTFOLIO</strong>
            <span>⌄ &nbsp; app</span>
            <a href="#about-me">↳ &nbsp; about.md</a>
            <a href="#skills">↳ &nbsp; skills.json</a>
            <span>⌄ &nbsp; projects</span>
            {PROJECTS.map((p) => (
              <a key={p.title} href={"#" + p.title.toLowerCase()}>
                ↳ &nbsp; {p.title}
              </a>
            ))}
            <a href={PROFILE.resume}>▧ &nbsp; resume.pdf</a>
          </nav>
          <div className="document">
            <div className="tab">
              <VscTerminal /> &nbsp; welcome.tsx
            </div>
            <div className="doc-body">
              <span className="dim">Hi, I’m</span>
              <h2>
                Yashit Arora<span>.</span>
              </h2>
              <p>
                Computer Science at Thapar. I build forecasting models and the
                software people use to understand their results.
              </p>
              <div className="snippet">
                <small>portfolio / profile.ts</small>
                <code>
                  <b>const</b> profile = &#123;
                  <br />
                  &nbsp; focus: <em>&quot;Applied machine learning&quot;</em>,
                  <br />
                  &nbsp; tools: [<em>&quot;Python&quot;</em>,{" "}
                  <em>&quot;SQL&quot;</em>, <em>&quot;Java&quot;</em>],
                  <br />
                  &nbsp; project: <em>&quot;MeterIQ&quot;</em>
                  <br />
                  &#125;
                </code>
              </div>
              <div className="links">
                <a className="primary" href="#projects">
                  Explore my work ↓
                </a>
                <a href={PROFILE.resume}>Résumé ↗</a>
              </div>
            </div>
          </div>
          <aside className="inspector">
            <small>Current focus</small>
            <div className="focus-box">
              <span /> Applied ML &amp; forecasting
            </div>
            <small>Toolkit</small>
            <div className="mini-stack">
              <b>Py</b>
              <b>SQL</b>
              <b>Jv</b>
              <b>TS</b>
            </div>
            <small>Featured work</small>
            {PROJECTS.slice(0, 3).map((p) => (
              <a href={"#" + p.title.toLowerCase()} key={p.title}>
                <Image src={p.image} alt="" width={280} height={125} />
                <strong>{p.title} ↗</strong>
              </a>
            ))}
          </aside>
        </div>
        <div className="status">
          <span>
            <VscGitMerge /> main
          </span>
          <span>Yashit Arora · Portfolio</span>
          <span>TypeScript JSX</span>
        </div>
      </div>
      <dialog ref={dialog} className="palette" aria-label="Search portfolio">
        <div>
          <input
            type="search"
            autoFocus
            aria-label="Search by project or section"
            placeholder="Find a project or section…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            onClick={() => dialog.current?.close()}
            aria-label="Close search"
          >
            Esc
          </button>
        </div>
        <ul>
          {results.map((d) => (
            <li key={d.name}>
              <a href={d.href} onClick={() => dialog.current?.close()}>
                {d.name}
                <span>↗</span>
              </a>
            </li>
          ))}
        </ul>
        {!results.length && <p>No matching projects or sections.</p>}
      </dialog>
    </>
  );
}
