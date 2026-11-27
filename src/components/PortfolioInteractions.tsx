"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Braces, BrainCircuit, Database, ShieldCheck, Server, Activity, Gamepad2 } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { expertise, projects, skillNotes } from "@/data/portfolio";
import Visual from "./Visual";

gsap.registerPlugin(useGSAP, ScrollTrigger);
const domains = [
  { name: "Software", icon: Braces, text: "APIs and backends that connect ideas to working products.", slugs: ["java-rmi-supervision", "foxvoid-security"] },
  { name: "AI", icon: BrainCircuit, text: "Agents, retrieval, and tools working together in a single workflow.", slugs: ["agent-orchestration", "wireless-iot"] },
  { name: "Data", icon: Database, text: "From structured data to explainable decisions in wireless IoT.", slugs: ["wireless-iot", "agent-orchestration"] },
  { name: "Security", icon: ShieldCheck, text: "Secure applications and hands-on learning through Foxvoid.", slugs: ["foxvoid-security", "cybersecurity-learning"] },
];

export function HeroExplorer() {
  const [active, setActive] = useState(0);
  return <div className="system-diagram hero-explorer">
    <div className="domain-map">
      <svg viewBox="0 0 340 170" fill="none" aria-hidden="true">
        <path className="domain-wire" d="M48 42 170 85 292 42M48 128 170 85 292 128" />
        <path key={active} className="domain-signal" d={['M48 42 170 85','M292 42 170 85','M48 128 170 85','M292 128 170 85'][active]} />
        <circle cx="170" cy="85" r="24" className="domain-core" />
        <path d="m163 85 5 5 10-11" stroke="currentColor" strokeWidth="2" />
      </svg>
      {domains.map((domain, i) => { const Icon = domain.icon; return <button type="button" key={domain.name} className={`domain-node domain-${i}`} aria-pressed={active === i} aria-controls="domain-detail" onPointerEnter={event => { if (event.pointerType === "mouse") setActive(i); }} onFocus={() => setActive(i)} onClick={() => setActive(i)}><Icon size={18} aria-hidden="true" />{domain.name}</button>; })}
    </div>
    <p id="domain-detail" className="domain-detail" aria-live="polite" aria-atomic="true">{domains[active].text}</p>
    <span className="explorer-hint">Explore the connections</span>
  </div>;
}

export function WorkShowcase() {
  const scope = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(min-width: 961px)", () => {
      gsap.utils.toArray<HTMLElement>(".showcase-story", scope.current).forEach((story, index) => {
        ScrollTrigger.create({ trigger: story, start: "top 55%", end: "bottom 55%", onEnter: () => setActive(index), onEnterBack: () => setActive(index) });
      });
    });
    return () => media.revert();
  }, { scope });
  return <div ref={scope} className="work-showcase">
    <div className="showcase-stage">
      <div className="showcase-viewport">
        {projects.map((project, index) => <div key={project.slug} className={`showcase-frame ${active === index ? "is-current" : ""}`} aria-hidden={active !== index}><Visual kind={project.visual} /></div>)}
        <a className="showcase-open" href={`/projects/${projects[active].slug}/`} aria-label={`Read case study: ${projects[active].title}`}><ArrowUpRight size={26} /></a>
      </div>
      <div className="showcase-controls"><span>Explore the work</span><div aria-label="Choose a project">{projects.map((project, index) => <button type="button" key={project.slug} aria-label={`Show ${project.title}`} aria-pressed={active === index} onClick={() => { setActive(index); const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches; document.getElementById(`story-${project.slug}`)?.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "center" }); }}><span /></button>)}</div></div>
    </div>
    <div className="showcase-stories">{projects.map((project, index) => <article id={`story-${project.slug}`} key={project.slug} className={`showcase-story ${active === index ? "is-current" : ""}`}>
      <a className="showcase-mobile-image project-image" href={`/projects/${project.slug}/`} aria-label={`Read case study: ${project.title}`}><Visual kind={project.visual} /></a>
      <div className="project-meta"><span>{project.category}</span><span>{project.status}</span></div>
      <a className="project-title" href={`/projects/${project.slug}/`} onFocus={() => setActive(index)}><h3>{project.title}</h3><ArrowUpRight size={24} /></a>
      <p className="project-description">{project.description}</p>
      <div className="stack">{project.stack.slice(0, 4).map(tool => <span key={tool}>{tool}</span>)}</div>
      <a className="showcase-read text-link" href={`/projects/${project.slug}/`}>Explore project <ArrowUpRight size={16} /></a>
    </article>)}</div>
  </div>;
}

const skillIcons = [BrainCircuit, Database, Braces, Server, ShieldCheck, Gamepad2];
const related = [["agent-orchestration", "wireless-iot"], ["wireless-iot", "agent-orchestration"], ["foxvoid-security", "java-rmi-supervision"], ["agent-orchestration", "foxvoid-security"], ["foxvoid-security", "cybersecurity-learning"], ["heir-of-nothing"]];
export function SkillsExplorer() {
  const [selected, setSelected] = useState<number | null>(null);
  return <div className="skills-explorer">
    <p className="skills-instruction">Select a discipline to see it in practice.</p>
    <div className="expertise-list">{expertise.map(([title, ...skills], index) => {
      const Icon = skillIcons[index];
      return <div className={`expertise-row skill-row ${selected === index ? "is-selected" : ""}`} key={title}>
        <h3><button type="button" className="skill-category-button" aria-expanded={selected === index} aria-controls={`skill-projects-${index}`} onClick={() => setSelected(selected === index ? null : index)}><span className="skill-category-icon" aria-hidden="true"><Icon size={21} /></span>{title}<span className="skill-toggle" aria-hidden="true">{selected === index ? "−" : "+"}</span></button></h3>
        <p>{skills.map(skill => <span className="skill-chip" key={skill}>{skill}</span>)}</p>
        <div id={`skill-projects-${index}`} className="skill-projects" hidden={selected !== index}>
          <p className="skill-context">{skillNotes[index]}</p>{related[index].length > 0 && <span>Related work</span>}{related[index].map(slug => { const title = slug === "heir-of-nothing" ? "Heir of Nothing" : projects.find(p => p.slug === slug)!.title; return <a key={slug} href={`/projects/${slug}/`}>{title}<ArrowUpRight size={16} /></a>; })}
        </div>
      </div>;
    })}</div>
  </div>;
}