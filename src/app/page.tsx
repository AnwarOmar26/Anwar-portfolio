import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Linkedin,
} from "lucide-react";
import Header from "@/components/Header";
import Motion from "@/components/Motion";
import { HeroExplorer, WorkShowcase, SkillsExplorer } from "@/components/PortfolioInteractions";
import HeirExperience from "@/components/HeirExperience";
import { experience, person, repositoryShowcase } from "@/data/portfolio";
export default function Home() {
  return (
    <>
      <Header />
      <Motion>
        <main id="main">
          <section className="hero wrap">
            <div className="hero-kicker">
              <span className="status-dot" />
              AI & backend engineer, based in Lebanon
              <span className="hero-edition">Personal portfolio / 2026</span>
            </div>
            <div className="hero-heading">
              <h1>
                <span className="hero-line">
                  <span>Anwar</span>
                </span>
                <span className="hero-line surname">
                  <span>
                    Omar<span className="name-period">.</span>
                  </span>
                </span>
              </h1>
              <div className="hero-aside">
                <HeroExplorer />
                <p className="hero-intro">
                  I build intelligent systems, <br />
                  secure applications, and the <br />
                  backends that connect them.
                </p>
                <div className="hero-actions">
                  <a className="button primary" href="#work">
                    View projects <ArrowDownRight size={20} />
                  </a>
                  <a className="text-link" href="#contact">
                    Contact me <ArrowUpRight size={18} />
                  </a>
                </div>
              </div>
            </div>
            <div className="hero-foot">
              <span>AI & backend · Data · Indie games</span>
              <a href="#work" className="scroll-link">
                Scroll to selected work <ArrowDown size={16} />
              </a>
              <div className="socials">
                <a href={person.github} aria-label="Anwar on GitHub">
                  <Github size={18} />
                </a>
                <a href={person.linkedin} aria-label="Anwar on LinkedIn">
                  <Linkedin size={18} />
                </a>
              </div>
            </div>
          </section>

          <section id="about" className="about">
            <div className="wrap">
              <div className="about-rule" />
              <div className="about-grid">
                <div className="about-photo">
                  <div className="portrait-frame">
                  <img
                    src="/images/anwar-omar-800.webp"
                    srcSet="/images/anwar-omar-480.webp 480w, /images/anwar-omar-800.webp 800w, /images/anwar-omar-1200.webp 1200w"
                    sizes="(max-width:760px) calc(100vw - 40px), 40vw"
                    width="1599"
                    height="1066"
                    loading="lazy"
                    alt="Anwar Omar standing outdoors in a blue shirt"
                  />
                  </div>
                  <div className="photo-note">
                    <span>Anwar Omar</span>
                    <span>Tripoli, Lebanon</span>
                  </div>
                </div>
                <div className="about-copy">
                  <p className="eyebrow">The engineer behind the work</p>
                  <h2>
                    Curious by nature.
                    <br />
                    Engineer by training.
                  </h2>
                  <p>
                    I'm a software engineer with a background in Computer &
                    Communication Engineering and a master's in IoT and Smart
                    Systems from the Lebanese University.
                  </p>
                  <p>
                    My work connects backend development, AI, data, and
                    cybersecurity. I enjoy the part where an idea becomes a
                    system people can use: connecting agents to tools, turning
                    research into software, or making technical learning
                    hands-on.
                  </p>
                  <p>
                    Today, I'm a Data Engineer at MAGNOOS and a co-founder of
                    Foxvoid, where I work on security education, interactive
                    labs, and new learning products. I also develop Heir of Nothing, an original dark fantasy RPG in Godot.
                  </p>
                </div>
              </div>
            </div>
          </section>
          <HeirExperience />
          <section id="work" className="work wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Ideas into working systems</p>
                <h2>
                  <span className="accent-underline">Selected work
                    <svg viewBox="0 0 300 14" fill="none" aria-hidden="true"><path d="M3 10C65 2 155 3 215 5C247 6 274 6 297 8" /></svg>
                  </span><span className="small-count">(06)</span>
                </h2>
              </div>
              <p>
                A selection of professional work,
                <br />
                research, and interface concepts.
              </p>
            </div>
            <WorkShowcase />
          </section>
          <section id="experience" className="experience wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow">People, teams & real-world problems</p>
                <h2>Experience</h2>
              </div>
              <p>
                From AI workflows to data systems.
                <br />
                Always building, always learning.
              </p>
            </div>
            <div className="timeline">
              {experience.map((e, i) => (
                <details
                  key={e.company}
                  className="experience-item"
                  open={i === 0}
                >
                  <summary>
                    <span className="timeline-date">
                      <i />
                      {e.date}
                    </span>
                    <span className="timeline-role">
                      <strong>{e.role}</strong>
                      <span>{e.company}</span>
                    </span>
                    <span className="expand-icon" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <div className="experience-detail">
                    <p>{e.text}</p>
                    <div className="stack">
                      {e.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                </details>
              ))}
            </div>
          </section>
          <section id="expertise" className="expertise">
            <div className="wrap">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">A practical engineering toolkit</p>
                  <h2>Technical expertise</h2>
                </div>
                <p>
                  The tools change.
                  <br />
                  The focus stays on the problem.
                </p>
              </div>
              <SkillsExplorer />
            </div>
          </section>
          <section id="github" className="github-showcase wrap">
            <div className="section-heading"><div><p className="eyebrow">Studies, experiments & source code</p><h2>More from GitHub</h2></div><a className="text-link" href={person.github}>View profile <ArrowUpRight size={18} /></a></div>
            {repositoryShowcase.map(repo => <article className="repository-entry" key={repo.href}>
              <div className="repository-symbol" aria-hidden="true"><Github size={38} /></div>
              <div><p className="eyebrow">{repo.category}</p><h3><a href={repo.href}>{repo.name}<ArrowUpRight size={24} /></a></h3><p>{repo.description}</p><div className="stack">{repo.technologies.map(tool => <span key={tool}>{tool}</span>)}</div></div>
              <a className="text-link repository-action" href={repo.href}>Read the code <ArrowUpRight size={18} /></a>
            </article>)}
            <p className="github-footnote">The Java RMI supervisor–student system is included in <a href="/projects/java-rmi-supervision/">Selected work</a>, with its source repository linked in the case study.</p>
          </section>
          <section className="education wrap" id="education">
            <div>
              <p className="eyebrow">Education & research</p>
              <h2>
                A foundation <br />
                in engineering.
              </h2>
            </div>
            <div className="education-list">
              <article>
                <span>2025</span>
                <h3>Master's in IoT and Smart Systems</h3>
                <p>Lebanese University · Faculty of Engineering</p>
              </article>
              <article>
                <span>2020 — 2025</span>
                <h3>Computer & Communication Engineering Diploma</h3>
                <p>Lebanese University · Faculty of Engineering</p>
              </article>
              <a href="/projects/wireless-iot/" className="research-link">
                <span>
                  Research focus
                  <br />
                  <strong>Explainable sensor placement in wireless IoT</strong>
                </span>
                <ArrowUpRight />
              </a>
            </div>
          </section>
          <section id="contact" className="contact">
            <div className="wrap">
              <div className="contact-top">
                <span className="status-dot" />
                <p>Have a project or a question?</p>
              </div>
              <h2>
                Let's build
                <br />
                something useful<span>.</span>
              </h2>
              <a className="email-link" href={`mailto:${person.email}`}>
                {person.email}
                <ArrowUpRight />
              </a>
              <div className="contact-bottom">
                <p>
                  Based in Lebanon.
                  <br />
                  Working across software, AI, and data.
                </p>
                <div>
                  <a href={person.github}>
                    GitHub <ArrowUpRight size={16} />
                  </a>
                  <a href={person.linkedin}>
                    LinkedIn <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>
      </Motion>
      <footer className="footer wrap">
        <a className="wordmark" href="#main">
          anwar<span className="mark-dot">.</span>
        </a>
        <span>© 2026 Anwar Omar</span>
        <a href="#main">Back to top ↑</a>
      </footer>
    </>
  );
}
