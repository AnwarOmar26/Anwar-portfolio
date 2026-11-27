"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TeaserPlayer from "./TeaserPlayer";
import { game } from "@/data/portfolio";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function HeirExperience({ dedicated = false }: { dedicated?: boolean }) {
  const scope = useRef<HTMLElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add({
      desktop: "(min-width: 1024px)",
      tablet: "(min-width: 761px) and (max-width: 1023px)",
      motion: "(prefers-reduced-motion: no-preference)",
    }, context => {
      const { desktop, tablet, motion } = context.conditions!;
      const section = scope.current;
      if (!motion || !section) return;
      if (!dedicated && (desktop || tablet)) {
        section.dataset.sceneMode = "scroll";
        // One timeline owns every property in this scene. No pin, added scroll
        // distance, or scroll interception: progress follows the section itself.
        const scene = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            id: "heir-cinematic-scene", trigger: section,
            start: "top 90%", end: "bottom 65%", scrub: .55,
            invalidateOnRefresh: true,
          },
        });
        scene.addLabel("world", 0)
          .fromTo(".heir-backdrop", { scale: 1.06, yPercent: -2 }, { scale: 1, yPercent: tablet ? 1 : 3, duration: 1 }, "world")
          .fromTo(".heir-atmosphere", { opacity: .65 }, { opacity: .08, duration: .38 }, "world")
          .fromTo(".heir-foreground", { yPercent: 12 }, { yPercent: tablet ? -3 : -10, duration: 1 }, "world")
          .addLabel("title", .1)
          .fromTo(".heir-title-line > span", { yPercent: 105, opacity: .35 }, { yPercent: 0, opacity: 1, stagger: .045, duration: .23, ease: "power2.out" }, "title")
          .fromTo(".heir-tagline", { y: 15, opacity: .4 }, { y: 0, opacity: 1, duration: .23 }, .24)
          .addLabel("journey", .34)
          .fromTo(".heir-wanderer", { opacity: 0, xPercent: 3, scale: 1.035 }, { opacity: .8, xPercent: 0, scale: 1, duration: .35 }, "journey")
          .fromTo(".heir-intro", { y: 16, opacity: .35 }, { y: 0, opacity: 1, duration: .25 }, .38)
          .fromTo(".heir-fog", { xPercent: -4, opacity: .05 }, { xPercent: tablet ? 2 : 6, opacity: .24, duration: .65 }, "world")
          .addLabel("teaser", .53)
          .fromTo(".teaser-player", { y: 18, scale: .97, opacity: .65 }, { y: 0, scale: 1, opacity: 1, duration: .25, ease: "power2.out" }, "teaser")
          .addLabel("return", .82)
          .to(".heir-fog", { opacity: 0, duration: .18 }, "return")
          .to(".heir-atmosphere", { opacity: .24, duration: .18 }, "return");
      } else {
        section.dataset.sceneMode = "reveal";
        // Mobile and the dedicated hero use a short entrance that replays on
        // either viewport entry; controls remain visible throughout.
        gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: { trigger: ".heir-title", start: "top 94%", end: "bottom top", toggleActions: "restart none restart none" },
        }).fromTo(".heir-title-line > span", { yPercent: 45, opacity: .5 }, { yPercent: 0, opacity: 1, duration: .75, stagger: .08 }, 0)
          .fromTo(".heir-tagline, .heir-intro", { y: 12, opacity: .5 }, { y: 0, opacity: 1, duration: .65, stagger: .1 }, .15)
          .fromTo(".heir-wanderer", { opacity: .2 }, { opacity: .65, duration: 1 }, .15);
      }
      return () => { section.dataset.sceneMode = "static"; };
    });
    return () => media.revert();
  }, { scope, dependencies: [dedicated], revertOnUpdate: true });

  const Heading = dedicated ? "h1" : "h2";
  return <section ref={scope} id="heir-of-nothing" data-scene-mode="static" className={`heir-experience ${dedicated ? "heir-dedicated" : "heir-home"}`} aria-labelledby="heir-title">
    <div className="heir-backdrop" aria-hidden="true"><img src="/game/heir-of-nothing/kingdom-1600.webp" srcSet="/game/heir-of-nothing/kingdom-800.webp 800w, /game/heir-of-nothing/kingdom-1600.webp 1600w" sizes="100vw" width="1600" height="900" loading={dedicated ? "eager" : "lazy"} alt="" /></div>
    <div className="heir-wanderer" aria-hidden="true"><img src="/game/heir-of-nothing/wanderer-800.webp" width="800" height="450" loading="lazy" alt="" /></div>
    <div className="heir-fog" aria-hidden="true" />
    <svg className="heir-foreground" viewBox="0 0 1440 150" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40 130 70 215 58 340 95 470 88 610 122 785 112 910 128 1040 102 1180 76 1290 85 1440 30V150H0Z" /></svg>
    <div className="heir-shade" aria-hidden="true" />
    <div className="heir-atmosphere" aria-hidden="true" />
    <div className="wrap heir-content">
      <div className="heir-topline"><span>An original game by Anwar Omar</span><span className="heir-status"><i />In development</span></div>
      <div className="heir-opening">
        <p className="heir-overline">An original dark fantasy RPG</p>
        <Heading id="heir-title" className="heir-title"><span className="heir-title-line"><span>Heir of</span></span><span className="heir-title-line"><span>Nothing<span className="heir-period">.</span></span></span></Heading>
        <p className="heir-tagline">{dedicated ? game.pageTagline : game.tagline}</p>
        <p className="heir-intro">{dedicated ? game.pageDescription : game.description}</p>
      </div>
      <div className="heir-bottom">
        <div className="heir-game-info"><dl><div><dt>Engine</dt><dd>Godot Engine</dd></div><div><dt>Genre</dt><dd>Dark Fantasy / RPG</dd></div><div><dt>Platform</dt><dd>PC</dd></div></dl>
          {!dedicated ? <a className="button primary heir-cta" href={game.href}>Explore the world <ArrowUpRight size={20} /></a> : <a className="heir-return" href="/">Return to portfolio <ArrowUpRight size={18} /></a>}
        </div>
        <TeaserPlayer />
      </div>
      <p className="heir-art-credit">Visual development · Original concept art, not gameplay</p>
    </div>
  </section>;
}