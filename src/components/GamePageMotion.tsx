"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);
export default function GamePageMotion({ children }: { children: React.ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>(".game-chapter", scope.current).forEach(chapter => {
        const elements = chapter.querySelectorAll("h2, .game-copy, figure");
        gsap.fromTo(elements, { y: 18, opacity: .45 }, {
          y: 0, opacity: 1, duration: .8, stagger: .08, ease: "power3.out",
          scrollTrigger: { trigger: chapter, start: "top 90%", end: "bottom top", toggleActions: "restart none restart none" },
        });
      });
      media.add("(min-width: 761px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(".game-world-image", { yPercent: -2, scale: 1.045 }, {
          yPercent: 2, scale: 1.01, ease: "none",
          scrollTrigger: { trigger: ".game-world", start: "top bottom", end: "bottom top", scrub: .5 },
        });
      });
    });
    return () => media.revert();
  }, { scope });
  return <div ref={scope} className="game-chapters">{children}</div>;
}