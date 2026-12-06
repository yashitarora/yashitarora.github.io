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
  return (
    <>
      <dialog
        id="portfolio-search"
        suppressHydrationWarning
        className="palette"
        aria-label="Search portfolio"
      >
        <div>
          <input
            type="search"
            autoFocus
            aria-label="Search by project or section"
            placeholder="Find a project or section…"
          />
          <button type="button" data-close-search aria-label="Close search">
            Esc
          </button>
        </div>
        <ul>
          {destinations.map((d) => (
            <li key={d.name} data-search-name={d.name} suppressHydrationWarning>
              <a href={d.href}>
                {d.name}
                <span>↗</span>
              </a>
            </li>
          ))}
        </ul>
        <p data-no-results hidden suppressHydrationWarning>
          No matching projects or sections.
        </p>
      </dialog>
      <div className="editor">
        <header className="editor-bar">
          <span className="lights" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="window-name">Portfolio</span>
          <button
            className="search"
            type="button"
            aria-haspopup="dialog"
            aria-controls="portfolio-search"
          >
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
            <button
              type="button"
              aria-haspopup="dialog"
              aria-controls="portfolio-search"
              aria-label="Search"
            >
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
              <h2>{PROFILE.name}</h2>
              <p>
                I study Computer Science at Thapar and graduate in 2028. My
                interests are forecasting, anomaly detection, and building
                software that helps people understand their data.
              </p>
              <div className="links">
                <a className="primary" href="#projects">
                  Explore my projects ↓
                </a>
                <a href={PROFILE.resume}>Résumé (PDF) ↗</a>
              </div>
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
                  &nbsp; graduation: 2028
                  <br />
                  &#125;
                </code>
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
                <span className="project-credit">{p.category}</span>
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
    </>
  );
}
