"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(useGSAP, ScrollTrigger);
export default function Motion({ children }: { children: React.ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const replayOnEntry = {
          start: "top 92%",
          end: "bottom top",
          toggleActions: "restart none restart none",
        };
        // Keep the document and its links readable before animation initializes.
        gsap.fromTo("[data-scroll-progress]", { scaleX: 0 }, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: scope.current, start: "top top", end: "bottom bottom", scrub: 0.2 },
        });
        // The head owns the first CSS entrance, independently of React loading.
        // GSAP binds only after it finishes, then handles viewport re-entry.
        let active = true;
        let heroBound = false;
        const heroContext = gsap.context(() => {}, scope);
        const bindHeroReplay = () => {
          if (!active || heroBound || ["pending", "entering"].includes(document.documentElement.dataset.heroState || "")) return;
          heroBound = true;
          heroContext.add(() => {
            const supporting = ".hero-intro, .hero-actions, .hero-foot";
            const hero = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
            hero.fromTo(".hero-line > span", { y: 26, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, duration: 0.85, stagger: 0.12, immediateRender: false }, 0)
              .fromTo(supporting, { y: 10, autoAlpha: 0 },
                { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.08, immediateRender: false }, 0.25)
              .fromTo(".system-diagram", { scale: 0.97, autoAlpha: 0 },
                { scale: 1, autoAlpha: 1, duration: 0.8, immediateRender: false }, 0.15);
            hero.progress(1).pause();
            let armed = false;
            ScrollTrigger.create({
              trigger: ".hero-heading", start: "top 92%", end: "bottom top",
              onEnter: () => { if (armed) hero.restart(); },
              onEnterBack: () => { if (armed) hero.restart(); },
            });
            armed = true;
          });
        };
        window.addEventListener("portfolio:hero-ready", bindHeroReplay);
        document.fonts.ready.then(bindHeroReplay);

        gsap.utils.toArray<HTMLElement>(".project-image").forEach((image) => {
          gsap.fromTo(image,
            { clipPath: "inset(8% 0% 8% 0%)", y: 18 },
            { clipPath: "inset(0% 0% 0% 0%)", y: 0, duration: 0.85, ease: "power3.out",
              scrollTrigger: { ...replayOnEntry, trigger: image },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>(".section-heading").forEach((heading) => {
          gsap.fromTo(heading, { "--rule-progress": 0 }, {
            "--rule-progress": 1, duration: 0.9, ease: "power2.out",
            scrollTrigger: { ...replayOnEntry, trigger: heading, start: "top 85%" },
          });
        });

        gsap.utils.toArray<SVGPathElement>(".accent-underline path").forEach((path) => {
          const length = path.getTotalLength();
          gsap.fromTo(path, { strokeDasharray: length, strokeDashoffset: length }, {
            strokeDashoffset: 0, duration: 1.05, ease: "power2.out",
            scrollTrigger: { ...replayOnEntry, trigger: path.closest(".section-heading"), start: "top 85%" },
          });
        });

        gsap.utils.toArray<HTMLElement>(".expertise-row").forEach((row) => {
          const icon = row.querySelector(".skill-category-icon");
          const skills = row.querySelectorAll("p > span");
          const sequence = gsap.timeline({
            scrollTrigger: { ...replayOnEntry, trigger: row, start: "top 88%" },
            defaults: { ease: "power2.out" },
          });
          sequence.fromTo(row, { "--skill-trace": 0 }, { "--skill-trace": 1, duration: 0.9 }, 0);
          if (icon) sequence.fromTo(icon, { scale: 0.8, opacity: 0.5 }, { scale: 1, opacity: 1, duration: 0.55 }, 0);
          sequence.fromTo(skills,
            { y: 16, scale: 0.96, opacity: 0.4 },
            { y: 0, scale: 1, opacity: 1, duration: 0.55, stagger: 0.075, ease: "power3.out" },
            0.12,
          );
          ScrollTrigger.create({ trigger: row, start: "top 70%", end: "bottom 25%", toggleClass: "is-skill-active" });
        });

        gsap.fromTo(".timeline", { "--timeline-progress": 0 }, {
          "--timeline-progress": 1, ease: "none",
          scrollTrigger: { trigger: ".timeline", start: "top 65%", end: "bottom 65%", scrub: 0.5 },
        });
        gsap.utils.toArray<HTMLElement>(".experience-item").forEach((item) => {
          ScrollTrigger.create({ trigger: item, start: "top 65%", end: "bottom 35%", toggleClass: "is-in-view" });
        });

        gsap.fromTo(".portrait-frame img", { scale: 1.055 }, {
          scale: 1, ease: "none",
          scrollTrigger: { trigger: ".portrait-frame", start: "top bottom", end: "bottom center", scrub: 0.7 },
        });
        gsap.fromTo(
          ".about-rule",
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: "left",
            ease: "none",
            scrollTrigger: {
              trigger: ".about",
              start: "top 80%",
              end: "top 25%",
              scrub: 1,
            },
          },
        );

        // Native experience disclosures change the height of the page.
        const disclosures = scope.current?.querySelectorAll("details") ?? [];
        const refresh = () => ScrollTrigger.refresh();
        const skillButtons = scope.current?.querySelectorAll(".skill-category-button") ?? [];
        let refreshFrame = 0;
        const refreshSkills = () => { cancelAnimationFrame(refreshFrame); refreshFrame = requestAnimationFrame(refresh); };
        skillButtons.forEach((button) => button.addEventListener("click", refreshSkills));
        disclosures.forEach((item) => item.addEventListener("toggle", refresh));
        document.fonts.ready.then(() => { if (active) refresh(); });
        return () => {
          active = false;
          cancelAnimationFrame(refreshFrame);
          skillButtons.forEach((button) => button.removeEventListener("click", refreshSkills));
          window.removeEventListener("portfolio:hero-ready", bindHeroReplay);
          heroContext.revert();
          disclosures.forEach((item) => item.removeEventListener("toggle", refresh));
        };
      });
      return () => media.revert();
    },
    { scope },
  );
  return <div ref={scope}><div className="scroll-progress" data-scroll-progress aria-hidden="true" />{children}</div>;
}
