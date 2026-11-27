import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://anwaromar.pages.dev",
  ),
  icons: { icon: "/favicon.svg" },
  title: {
    default: "Anwar Omar — AI & Backend Engineer",
    template: "%s — Anwar Omar",
  },
  description:
    "AI & backend engineer, data engineer, and indie game developer based in Lebanon. Co-founder of Foxvoid Security and creator of Heir of Nothing.",
  openGraph: {
    title: "Anwar Omar — AI & Backend Engineer",
    description: "Intelligent systems. Thoughtful engineering.",
    type: "website",
    images: [{ url: "/images/anwar-omar.jpeg", width: 1599, height: 1066 }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};
const themeScript = `try{var q=new URLSearchParams(location.search).get('theme');if(q==='light'||q==='dark')localStorage.setItem('anwar-theme',q);var t=localStorage.getItem('anwar-theme');document.documentElement.dataset.theme=t||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch(e){document.documentElement.dataset.theme=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}`;
const heroPreparation = `if(location.pathname==='/'&&matchMedia('(prefers-reduced-motion: no-preference)').matches){(function(){var root=document.documentElement;root.dataset.heroState='pending';var finish=function(){root.dataset.heroState='ready';window.dispatchEvent(new Event('portfolio:hero-ready'))};var fallback=setTimeout(finish,4000);var begin=function(){Promise.race([document.fonts.ready,new Promise(function(resolve){setTimeout(resolve,1200)})]).then(function(){if(root.dataset.heroState!=='pending')return;root.dataset.heroState='entering';setTimeout(function(){clearTimeout(fallback);finish()},1250)})};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',begin,{once:true});else begin()})()}`;
const heroPreparationStyle = `@keyframes hero-first-in{from{opacity:0;transform:translateY(36px)}to{opacity:1;transform:translateY(0)}}@media(prefers-reduced-motion:no-preference){html[data-hero-state=pending] .hero-line>span,html[data-hero-state=pending] .hero-intro,html[data-hero-state=pending] .hero-actions,html[data-hero-state=pending] .hero-foot,html[data-hero-state=pending] .system-diagram{visibility:hidden}html[data-hero-state=entering] .hero-line>span,html[data-hero-state=entering] .hero-intro,html[data-hero-state=entering] .hero-actions,html[data-hero-state=entering] .hero-foot,html[data-hero-state=entering] .system-diagram{animation:hero-first-in .85s cubic-bezier(.22,1,.36,1) both}html[data-hero-state=entering] .surname>span{animation-delay:.14s}html[data-hero-state=entering] .hero-intro{animation-delay:.25s}html[data-hero-state=entering] .hero-actions{animation-delay:.35s}html[data-hero-state=entering] .hero-foot{animation-delay:.4s}html[data-hero-state=entering] .system-diagram{animation-delay:.2s}}`;
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/space-grotesk-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <style dangerouslySetInnerHTML={{ __html: heroPreparationStyle }} />
        <script dangerouslySetInnerHTML={{ __html: heroPreparation }} />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
