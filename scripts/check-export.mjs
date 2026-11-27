import fs from "node:fs";
import path from "node:path";
const root = path.resolve("out");
const pages = [];
function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith(".html")) pages.push(p);
  }
}
walk(root);
const missing = [];
for (const page of pages) {
  const html = fs.readFileSync(page, "utf8");
  for (const m of html.matchAll(/(?:href|src)="([^"#]+)"/g)) {
    const value = m[1].replaceAll("&amp;", "&").split(/[?#]/)[0];
    if (!value.startsWith("/")) continue;
    const target = path.join(root, decodeURIComponent(value));
    if (
      !fs.existsSync(target) &&
      !fs.existsSync(path.join(target, "index.html"))
    )
      missing.push(`${path.relative(root, page)}: ${value}`);
  }
}
for (const slug of [
  "heir-of-nothing",
  "foxvoid-security",
  "agent-orchestration",
  "wireless-iot",
  "cybersecurity-learning",
  "java-rmi-supervision",
  "oud-perfume-storefront",
])
  if (!fs.existsSync(path.join(root, "projects", slug, "index.html")))
    missing.push(`Missing case study: ${slug}`);
if (missing.length) {
  console.error(missing.join("\n"));
  process.exitCode = 1;
} else
  console.log(
    `PASS: ${pages.length} exported HTML pages; internal links, local assets, and all six engineering case studies and the game page exist.`,
  );
