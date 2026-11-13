import { artwork } from "@/data/portfolio";
export default function Visual({ kind, detail = false }: { kind: string; detail?: boolean }) {
  const sizes = detail ? "(max-width:760px) calc(100vw - 40px), (min-width:1432px) 1320px, calc(100vw - 112px)" : "(max-width:760px) calc(100vw - 40px), 50vw";
  if (kind === "brand") return <div className="real-visual"><img src="/projects/foxvoid-security-real.webp" srcSet="/projects/foxvoid-security-real-480.webp 480w, /projects/foxvoid-security-real-800.webp 800w, /projects/foxvoid-security-real-1200.webp 1200w, /projects/foxvoid-security-real.webp 1440w" sizes={sizes} width="1440" height="900" loading="lazy" alt="Real screenshot of the Foxvoid Security corporate website in its original design" /></div>;
  const image = artwork[kind];
  if (!image) return null;
  return <div className="raster-visual"><img src={`/projects/${image.file}`} srcSet={[480, 800, 1200, 1600].map(width => `/projects/${image.file.replace(".webp", width === 1600 ? ".webp" : `-${width}.webp`)} ${width}w`).join(",")} sizes={sizes} alt={image.alt} width="1600" height="900" loading="lazy" />{!detail && kind !== "oud" ? <span>Interface concept</span> : null}</div>;
}
