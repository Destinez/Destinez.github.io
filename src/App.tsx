import { useEffect, useRef, useState } from "react";
import { contact, education, person } from "./data/content";
import { career, capabilities, publicWork } from "./data/portfolio";
import { SystemIllustration } from "./components/SystemIllustration";

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <path d={diagonal ? "M6 18 18 6M6 6h12v12" : "M4 12h15m-6-6 6 6-6 6"} />
    </svg>
  );
}

const navigation = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Selected code" },
  { id: "about", label: "About" },
];

function Header() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  return (
    <header className="site-header">
      <div className="header-inner wrap">
        <a
          className="wordmark"
          href="#home"
          aria-label="Obaro, back to top"
          onClick={() => setOpen(false)}
        >
          <span className="brand-symbol">
            o<span>.</span>
          </span>
          <span>
            obaro<span className="wordmark-dot">.</span>
          </span>
        </a>
        <button
          ref={button}
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
          <span aria-hidden="true">{open ? "−" : "+"}</span>
        </button>
        <nav
          id="main-navigation"
          className={open ? "navigation is-open" : "navigation"}
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            className="nav-contact"
            href="#contact"
            onClick={() => setOpen(false)}
          >
            Let’s talk <Arrow diagonal />
          </a>
        </nav>
      </div>
    </header>
  );
}

function SectionLabel({
  number,
  children,
}: {
  number: string;
  children: React.ReactNode;
}) {
  return (
    <p className="section-label">
      <span>{number}</span>
      {children}
    </p>
  );
}

function Hero() {
  return (
    <section id="home" className="hero wrap" aria-labelledby="hero-heading">
      <div className="hero-main">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="status-dot" /> Senior full-stack engineer
          </p>
          <h1 id="hero-heading">
            Hi, I’m Obaro.
            <br />I <em>build software.</em>
          </h1>
          <p className="hero-intro">
            Full-stack engineer in Lagos, with eight years building for teams
            and their users.
          </p>
          <p className="hero-description">
            I’ve built fintech backends, a movie streaming engine, and staff
            appraisal software for the Nigerian Ports Authority.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#experience">
              See my experience <Arrow />
            </a>
            <a className="text-link" href={`mailto:${contact.email}`}>
              Get in touch <Arrow diagonal />
            </a>
          </div>
          <p className="hero-location">
            <span aria-hidden="true">↳</span> Lagos, Nigeria. Open to working
            abroad.
          </p>
        </div>
        <div className="hero-art">
          <SystemIllustration />
          <div className="art-caption">
            <span>FRONTEND / BACKEND</span>
            <span>01 / FULL STACK</span>
          </div>
        </div>
      </div>
      <div className="hero-foot">
        <span className="mono">A LITTLE CONTEXT</span>
        <p>
          <strong>8 years</strong>
          <span>building production software</span>
        </p>
        <p>
          <strong>Full-stack</strong>
          <span>frontend, backend, and delivery</span>
        </p>
        <a href="#experience" aria-label="Scroll to professional experience">
          <span>Scroll to explore</span>
          <span className="scroll-arrow">↓</span>
        </a>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section
      id="experience"
      className="experience section-pad"
      aria-labelledby="experience-heading"
    >
      <div className="wrap">
        <SectionLabel number="01">PROFESSIONAL EXPERIENCE</SectionLabel>
        <div className="section-heading">
          <h2 id="experience-heading">
            What I’ve built.
            <br />
            <em>Where I’ve worked.</em>
          </h2>
          <p>
            Most of my work is for clients, so the code isn’t public. Here’s
            what I did and where I did it.
          </p>
        </div>
        <div className="impact-grid">
          <article className="impact-card impact-featured">
            <div className="card-top">
              <span className="mono">ENTERPRISE / PUBLIC SECTOR</span>
              <span aria-hidden="true">↗</span>
            </div>
            <div className="impact-number">
              4<span>ports</span>
            </div>
            <h3>No more paper appraisals.</h3>
            <p>
              Replaced paper-based reviews at the Nigerian Ports Authority with
              configurable KPIs, automatic scoring, and a three-stage approval
              workflow.
            </p>
            <div className="card-bottom">
              <span>Nigerian Ports Authority</span>
              <span>2023</span>
            </div>
          </article>
          <article className="impact-card">
            <div className="card-top">
              <span className="mono">FINTECH</span>
              <span aria-hidden="true">↗</span>
            </div>
            <div className="impact-mark" aria-hidden="true">
              <span>APEL</span>
              <span className="mini-blocks">▥</span>
            </div>
            <h3>The backend behind APEL.</h3>
            <p>
              Built and deployed APEL’s backend and admin dashboard: APIs, data
              models, and tools to manage users and transactions.
            </p>
            <div className="card-bottom">
              <span>Freelance delivery</span>
              <a
                href="https://apel.com.ng"
                target="_blank"
                rel="noreferrer"
                aria-label="Visit APEL’s company website (opens in a new tab)"
              >
                Company site <Arrow diagonal />
              </a>
            </div>
          </article>
          <article className="impact-card">
            <div className="card-top">
              <span className="mono">MEDIA / STREAMING</span>
              <span aria-hidden="true">↗</span>
            </div>
            <div className="stream-mark" aria-hidden="true">
              {Array.from({ length: 15 }, (_, i) => (
                <span key={i} />
              ))}
            </div>
            <h3>A streaming engine, from scratch.</h3>
            <p>
              Built Africanstreams’ movie streaming engine from the ground up,
              spanning microservices, GraphQL, CDN delivery, and media
              transcoding.
            </p>
            <div className="card-bottom">
              <span>Africanstreams / AfroDB</span>
              <span>2023-24</span>
            </div>
          </article>
        </div>
        <div className="career-layout">
          <div className="career-intro">
            <p className="eyebrow">THE JOURNEY SO FAR</p>
            <h3>
              The teams{" "}
              <br />
              I’ve worked with.
            </h3>
            <p>
              I’ve worked in-house, remotely, and as a freelancer. In each role,
              I’ve helped turn requirements into working software.
            </p>
            <a
              className="text-link"
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              Connect on LinkedIn <Arrow diagonal />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          <div className="career-list">
            {career.map((role, i) => (
              <article className="career-role" key={role.id}>
                <div className="timeline-dot" />
                <div className="role-meta">
                  <span>{role.periodLabel}</span>
                  {role.current && (
                    <span className="current-badge">Current</span>
                  )}
                </div>
                <div className="role-title">
                  <h3>{role.company}</h3>
                  <span className="role-index">0{i + 1}</span>
                </div>
                <p className="role-position">
                  {role.title}
                  <span> · {role.location}</span>
                </p>
                <ul>
                  {role.summary.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                <div className="chips">
                  {role.tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
        <p className="work-note">
          <span aria-hidden="true">↳</span> Client work stays with the client.
          The repositories below are my own projects.
        </p>
      </div>
    </section>
  );
}

function ProjectArt({ kind }: { kind: string }) {
  if (kind === "veil")
    return (
      <div className="project-art veil-art" aria-hidden="true">
        <div className="veil-orbit orbit-one" />
        <div className="veil-orbit orbit-two" />
        <div className="veil-orbit orbit-three" />
        <div className="veil-lock">
          <svg
            width="39"
            height="47"
            viewBox="0 0 39 47"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <rect x="5" y="19" width="29" height="23" rx="5" />
            <path d="M12 19v-7a7.5 7.5 0 0 1 15 0v7M19.5 28v6" />
          </svg>
        </div>
        <span className="art-micro">ENCRYPTED EXPENSES</span>
      </div>
    );
  if (kind === "fpl")
    return (
      <div className="project-art fpl-art" aria-hidden="true">
        <div className="pitch">
          <div className="pitch-circle" />
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <span className={`player player-${n}`} key={n} />
          ))}
        </div>
        <div className="brief-slip">
          <span>DEADLINE BRIEF</span>
          <b>Your team. Your picks.</b>
          <i />
          <i />
          <i />
        </div>
      </div>
    );
  return (
    <div className="project-art resonance-art" aria-hidden="true">
      <svg viewBox="0 0 400 240">
        <defs>
          <radialGradient id="orb">
            <stop stopColor="#d8b9e7" />
            <stop offset="1" stopColor="#7c5d91" />
          </radialGradient>
        </defs>
        {Array.from({ length: 21 }, (_, i) => (
          <ellipse
            key={i}
            cx="200"
            cy="120"
            rx={24 + i * 5.7}
            ry="87"
            transform={`rotate(${i * 8.57} 200 120)`}
            fill="none"
            stroke="url(#orb)"
            strokeWidth=".8"
            opacity=".8"
          />
        ))}
      </svg>
      <span className="art-micro">SAME INPUT. SAME IMAGE.</span>
    </div>
  );
}

function Projects() {
  return (
    <section
      id="projects"
      className="projects section-pad"
      aria-labelledby="projects-heading"
    >
      <div className="wrap">
        <SectionLabel number="02">SELECTED PUBLIC CODE</SectionLabel>
        <div className="section-heading">
          <h2 id="projects-heading">
            On my
            <br />
            <em>own time.</em>
          </h2>
          <div>
            <p>
              Outside client work, I try things out in code. These are personal
              projects, not finished products.
            </p>
            <a
              className="text-link"
              href={`${contact.github}?tab=repositories`}
              target="_blank"
              rel="noreferrer"
            >
              All repositories <Arrow diagonal />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
        <div className="project-grid">
          {publicWork.map((project, i) => (
            <article className="project-card" key={project.id}>
              <ProjectArt kind={project.art} />
              <div className="project-copy">
                <div className="project-meta">
                  <span>
                    0{i + 1} / {project.category}
                  </span>
                  <span>PUBLIC CODE</span>
                </div>
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
                <p className="project-caveat">{project.caveat}</p>
                <div className="chips">
                  {project.tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>
                <a
                  className="project-link"
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  View code <Arrow diagonal />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  const school = education[0];
  return (
    <section
      id="about"
      className="about section-pad wrap"
      aria-labelledby="about-heading"
    >
      <SectionLabel number="03">A LITTLE ABOUT ME</SectionLabel>
      <div className="about-grid">
        <div>
          <h2 id="about-heading">
            A bit more
            <br />
            <em>about me.</em>
          </h2>
          <p className="about-lead">
            I’m {person.fullName}. I work across the frontend and backend,
            and take projects through to deployment.
          </p>
          <p>
            My work has ranged from payroll and performance reviews to media
            delivery and payment integrations. I care about getting the details
            right, especially when people rely on the system to do their jobs.
          </p>
          <p>
            I try to write code that’s straightforward to maintain and make
            decisions the next developer can follow.
          </p>
          <div className="education">
            <span className="mono">EDUCATION</span>
            <h3>{school.degree}</h3>
            <p>
              {school.institution}
              <br />
              {school.periodLabel}
            </p>
          </div>
        </div>
        <div className="capabilities">
          <p className="eyebrow">MY EVERYDAY TOOLKIT</p>
          {capabilities.map((group, i) => (
            <div className="capability" key={group.title}>
              <span className="mono">0{i + 1}</span>
              <div>
                <h3>{group.title}</h3>
                <p>{group.items}</p>
              </div>
              <span className="capability-plus" aria-hidden="true">
                +
              </span>
            </div>
          ))}
          <p className="toolkit-note">
            Mostly TypeScript. Whatever the job needs.
          </p>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-heading"
    >
      <div className="wrap">
        <div className="contact-top">
          <p className="eyebrow">
            <span className="status-dot" /> OPEN TO ROLES & PROJECTS
          </p>
          <span className="mono">LAGOS, NIGERIA</span>
        </div>
        <div className="contact-main">
          <h2 id="contact-heading">
            Have something
            <br />
            <em>in mind?</em>
          </h2>
          <a
            className="contact-arrow"
            href={`mailto:${contact.email}`}
            aria-label={`Email Obaro at ${contact.email}`}
          >
            <Arrow diagonal />
          </a>
        </div>
        <div className="contact-bottom">
          <div>
            <a className="email-link" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            <p>{person.availability}</p>
          </div>
          <div className="social-links">
            <a href={contact.github} target="_blank" rel="noreferrer">
              GitHub <Arrow diagonal />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={contact.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <Arrow diagonal />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Experience />
        <Projects />
        <About />
        <Contact />
      </main>
      <footer className="site-footer wrap">
        <span>© {new Date().getFullYear()} Obaro Destiny Udurie</span>
        <span>Thanks for stopping by.</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}
