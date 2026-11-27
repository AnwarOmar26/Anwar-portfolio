import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import HeirExperience from "@/components/HeirExperience";
import GamePageMotion from "@/components/GamePageMotion";
import { game } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Heir of Nothing — Dark Fantasy RPG",
  description: game.pageDescription,
  alternates: { canonical: game.href },
  openGraph: {
    title: "Heir of Nothing — A past forgotten. A world that remembers.",
    description: game.pageDescription,
    images: [{ url: "/game/heir-of-nothing/kingdom-1600.webp", width: 1600, height: 900, alt: "A weathered medieval kingdom beneath a dramatic sky — concept art" }],
  },
  twitter: { card: "summary_large_image", title: "Heir of Nothing", description: game.pageDescription, images: ["/game/heir-of-nothing/kingdom-1600.webp"] },
};
const art = [
  { file: "wanderer", title: "The nameless wanderer", alt: "A lone armored traveler, seen from behind, overlooking a misty medieval landscape" },
  { file: "kingdom", title: "Beyond ancient walls", alt: "Weathered fortress walls and distant towers above a fog-filled valley" },
  { file: "throne", title: "Echoes in stone", alt: "An empty medieval hall with weathered stone, a crown, and warm firelight" },
];
export default function HeirOfNothing() {
  return <>
    <Header />
    <main id="main" className="game-page">
      <a className="game-back wrap text-link" href="/#heir-of-nothing"><ArrowLeft size={18} />Back to portfolio</a>
      <HeirExperience dedicated />
      <GamePageMotion>
        <section className="game-story game-chapter wrap" aria-labelledby="game-story-title">
          <div><p className="eyebrow">The story</p><h2 id="game-story-title">A past forgotten.<br />A world that remembers.</h2></div>
          <div className="game-copy">
            <p>He awakens in a world he does not recognize, with no memory of who he was or the life he once lived.</p>
            <p>Ancient kingdoms stand upon the ruins of forgotten promises. Beneath their crowns and crumbling walls, secrets endure long after those who buried them are gone.</p>
            <p>With no past to guide him and no name to define him, he must walk a path where every encounter carries meaning, every choice leaves a mark, and the truth may demand more than he is willing to give.</p>
            <p className="game-story-closing">For a man who remembers nothing, the world has much to tell.</p>
          </div>
        </section>
        <section className="game-world game-chapter" aria-labelledby="game-world-title"><div className="wrap">
          <div className="game-world-heading"><div><p className="eyebrow">The world</p><h2 id="game-world-title">Where kingdoms rise,<br />and histories fade.</h2></div><p className="game-copy">Beyond ancient walls lie forgotten settlements, untamed wilderness, and lands shaped by generations of conflict. Every place carries traces of those who came before, and not every story has survived unchanged.</p></div>
          <figure><div className="game-world-frame"><img className="game-world-image" src="/game/heir-of-nothing/environment-1600.webp" srcSet="/game/heir-of-nothing/environment-800.webp 800w, /game/heir-of-nothing/environment-1600.webp 1600w" sizes="(max-width:760px) calc(100vw - 40px), 90vw" width="1600" height="900" loading="lazy" alt="A side-scrolling environment study of ruined walls, distant mountains, and layered fog" /></div><figcaption>Environment study · Concept art, not gameplay</figcaption></figure>
        </div></section>
        <section className="game-journey game-time game-chapter wrap" aria-labelledby="game-journey-title"><p className="eyebrow">Your journey</p><h2 id="game-journey-title">Every choice leaves a mark.</h2><p className="game-copy">The people you meet, the paths you follow, and the decisions you make will shape the journey ahead. Some consequences are immediate. Others may only become clear much later.</p></section>
        <section className="game-gallery game-chapter wrap" aria-labelledby="visual-development-title">
          <div className="section-heading"><div><p className="eyebrow">Character & environment studies</p><h2 id="visual-development-title">Visual development</h2></div><p>Original generated concepts exploring the world.<br />Not screenshots or finished game assets.</p></div>
          <div className="game-art-grid">{art.map(item => <figure key={item.file}><img src={`/game/heir-of-nothing/${item.file}-800.webp`} srcSet={`/game/heir-of-nothing/${item.file}-800.webp 800w, /game/heir-of-nothing/${item.file}-1600.webp 1600w`} sizes="(max-width:760px) calc(100vw - 40px), 45vw" width="1600" height="900" loading="lazy" alt={item.alt} /><figcaption><span>{item.title}</span><span>Concept art</span></figcaption></figure>)}</div>
        </section>
        <section className="game-development game-chapter wrap"><div><p className="eyebrow">Development</p><h2>A world still<br />taking shape.</h2></div><div className="game-copy"><p>Heir of Nothing is an original independent dark fantasy game currently being developed with Godot. The artwork and visual concepts shown here offer an early glimpse into its evolving world.</p><dl><div><dt>Engine</dt><dd>Godot Engine</dd></div><div><dt>Genre</dt><dd>Dark Fantasy / RPG</dd></div><div><dt>Platform</dt><dd>PC</dd></div><div><dt>Status</dt><dd>In Development</dd></div></dl></div></section>
        <section className="game-closing wrap"><p>A world waiting to be discovered.</p><a href="/#work">Back to engineering work <ArrowUpRight size={30} /></a></section>
      </GamePageMotion>
    </main>
    <footer className="footer wrap"><a href="/">Anwar Omar</a><a href="/#contact">Get in touch <ArrowUpRight size={16} /></a></footer>
  </>;
}