import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import Visual from "@/components/Visual";
import { projects } from "@/data/portfolio";
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((p) => p.slug === slug);
  return { title: p?.title, description: p?.description };
}
export default async function Project({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = projects.find((p) => p.slug === slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <>
      <Header />
      <main id="main" className={`case-study ${p.color}`}>
        <section className="case-hero wrap">
          <a className="text-link" href="/#work">
            <ArrowLeft size={18} />
            Back to selected work
          </a>
          <div className="case-category">
            <span>{p.category}</span>
            <span>{p.status}</span>
          </div>
          <h1>{p.title}</h1>
          <p className="case-intro">{p.description}</p>
          <div className="stack">
            {p.stack.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          {p.slug === "java-rmi-supervision" && <a className="text-link" href="https://github.com/AnwarOmar26/Supervisor---Student-Management-System-Java-rmi-">View source on GitHub <ArrowUpRight size={18} /></a>}
          {p.live ? (
            <a href={p.live} className="button primary">
              Visit live website <ArrowUpRight size={18} />
            </a>
          ) : null}
        </section>
        <section
          className="case-visual wrap"
          aria-label="Project visualization"
        >
          <Visual kind={p.visual} detail />
          <p className="visual-caption">
            {p.visual === "brand"
              ? "Actual website capture · foxvoidsecurity.com. The original website design is preserved."
              : p.visual === "oud"
                ? "Sidr & Sillage · Oud, perfume oils, and fragrances."
                : p.visual === "learning" || p.visual === "sensors"
                ? "Interface redesign concept based on supplied application screenshots. Illustrative data."
                : "Interface concept · Illustrative product design, not a production screenshot."}
          </p>
        </section>
        <section className="case-body wrap">
          <div className="case-sidebar">
            <p className="eyebrow">Project notes</p>
            <h2>
            The engineering{" "}
              <br />
              behind the idea.
            </h2>
          </div>
          <div className="case-notes">
            <article>
              <h3>My role</h3>
              <p>{p.role}</p>
            </article>
            <article>
              <h3>Approach & contributions</h3>
              <ul>
                {p.approach.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </article>
            <article>
              <h3>Current status</h3>
              <p>{p.outcome}</p>
            </article>
          </div>
        </section>
        <section className="next-project wrap">
          <span>Next project</span>
          <a href={`/projects/${next.slug}/`}>
            <h2>{next.title}</h2>
            <ArrowUpRight size={40} />
          </a>
        </section>
      </main>
      <footer className="footer wrap">
        <a href="/">Anwar Omar</a>
        <a href="mailto:anwaromar727@gmail.com">
          Get in touch <ArrowUpRight size={16} />
        </a>
      </footer>
    </>
  );
}
