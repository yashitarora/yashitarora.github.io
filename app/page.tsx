import Image from "next/image";
import {
  PROFILE,
  PROJECTS,
  SKILL_ROWS,
  type PortfolioProject,
} from "@/constants";
import { Gallery, ContactCard, MotionSwitch } from "@/components/main/gallery";
import { Stage } from "@/components/main/stage";
import { Workspace } from "@/components/main/workspace";

function Meter() {
  return (
    <div className="meter-space" aria-hidden="true">
      <div className="meter-shell">
        <div className="meter-base" />
        <div className="meter-side" />
        <div className="meter-face">
          <div className="maker">
            METER<span>IQ</span>
          </div>
          <div className="lcd">
            <small>ACTIVE ENERGY</small>
            <strong>001284.6</strong>
            <span>kWh</span>
          </div>
          <div className="meter-led">
            <i /> &nbsp; 1000 imp/kWh
          </div>
          <div className="meter-ribs" />
          <div className="meter-strip">BR35 &nbsp; ▌▏▐▌▌▏▐▌▏▌▐▌</div>
        </div>
      </div>
    </div>
  );
}

function Project({ project }: { project: PortfolioProject }) {
  const { verification } = project;
  return (
    <article id={project.title.toLowerCase()} className="project">
      <div className="print">
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={720}
          height={350}
        />
      </div>
      <div className="project-copy">
        <small>{project.category}</small>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <p className="stack">{project.stack}</p>
        <div className="links">
          {project.website && <a href={project.website}>Open website ↗</a>}
          {project.link && <a href={project.link}>Repository ↗</a>}
          {project.title === "MeterIQ" && (
            <a href="https://github.com/aarushi2006/MeterIQ/pull/8">
              Forecasting fix ↗
            </a>
          )}
        </div>
        {verification && (
          <div className="proof">
            <a href={verification.report}>{verification.result} ↗</a>
            {verification.badge && (
              <a href={verification.report}>
                <Image
                  src={verification.badge}
                  alt="CampusFind CI on main"
                  width={115}
                  height={20}
                  unoptimized
                />
              </a>
            )}
            <p>{verification.description}</p>
            {verification.additionalCheck && (
              <a href={verification.additionalCheck.href}>
                PostgreSQL check ↗
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <main id="main">
      <Stage kind="intro">
        <div className="headline">
          <h1>Yashit Arora</h1>
          <p>I build forecasting models and the software around them.</p>
        </div>
        <div className="editor-frame">
          <Workspace />
        </div>
      </Stage>
      <div id="about-me">
        <Stage kind="reveal">
          <div className="about-panel">
            <div className="about-copy">
              <small>About me</small>
              <h2>
                Reading the
                <br />
                <i>signal.</i>
              </h2>
              <p>
                I like working with data whose patterns change over time. As a
                contributor to the MeterIQ team, I corrected how we evaluate
                electricity demand forecasts and built the billing flow that
                turns meter readings into monthly statements.
              </p>
            </div>
            <Meter />
          </div>
          <div className="curtain" aria-hidden="true">
            <small>Chapter 01</small>
            <strong>
              Who
              <br />I am
            </strong>
          </div>
        </Stage>
      </div>
      <section className="story" id="experience">
        <small>NES Technologies · AI/ML internship</small>
        <h2>
          Forecasting
          <br />
          <i>electricity demand.</i>
        </h2>
        <p>
          At NES Technologies, I worked on load forecasting and anomaly
          detection. I reduced mean absolute percentage error on the load
          forecast from 11.84% to 6.23%.
        </p>
      </section>
      <Stage kind="showcase">
        <div className="gallery-plane" aria-hidden="true">
          {PROJECTS.map((p) => (
            <Image
              key={p.title}
              src={p.image}
              alt=""
              width={720}
              height={350}
            />
          ))}
        </div>
        <div className="portal-title">
          <small>Chapter 02</small>
          <strong>
            The
            <br />
            showcase
          </strong>
        </div>
      </Stage>
      <Stage kind="contact-sheet">
        <div className="sheet-heading">
          <small>Project index</small>
          <h2>Choose a project.</h2>
        </div>
        <nav className="sheet-images" aria-label="Visual project index">
          {PROJECTS.map((p) => (
            <a href={"#" + p.title.toLowerCase()} key={p.title}>
              <Image src={p.image} alt="" width={720} height={350} />
              <span>{p.title} ↗</span>
            </a>
          ))}
        </nav>
      </Stage>
      <section className="work" id="projects">
        <div id="work" className="section-head">
          <small>Selected projects</small>
          <h2>Inside the work.</h2>
        </div>
        {PROJECTS.map((p) => (
          <Project key={p.title} project={p} />
        ))}
        <aside className="more">
          <strong>Also on GitHub</strong>
          <span>
            EmotionSense · Six-class emotion classification, 0.8144 macro F1.
          </span>
          <a href="https://github.com/yashitarora/nlp-emotion-app">
            View project ↗
          </a>
        </aside>
      </section>
      <Stage kind="fold">
        <div className="fold-content">
          <small>Chapter 03</small>
          <strong>The toolkit</strong>
        </div>
        <div className="fold-leaf top-leaf" />
        <div className="fold-leaf bottom-leaf" />
      </Stage>
      <Gallery />
      <section className="tools" id="skills">
        <h2>Tools I build with.</h2>
        <ul>
          {SKILL_ROWS.flat().map((s) => (
            <li key={s.name}>{s.name}</li>
          ))}
        </ul>
      </section>
      <footer id="contact">
        <ContactCard>
          <small>Contact · Yashit Arora</small>
          <h2>Let’s talk.</h2>
          <a href={PROFILE.email}>arorayashit22@gmail.com ↗</a>
        </ContactCard>
        <nav aria-label="Contact and profiles">
          <a href={PROFILE.github}>GitHub ↗</a>
          <a href={PROFILE.linkedin}>LinkedIn ↗</a>
          <a href={PROFILE.resume}>Résumé (PDF) ↗</a>
          <a href={PROFILE.sourceCode}>Portfolio source ↗</a>
          <a href="#main">Back to top ↑</a>
          <MotionSwitch />
        </nav>
        <div className="wordmark" aria-hidden="true">
          Yashit Arora
        </div>
      </footer>
    </main>
  );
}
