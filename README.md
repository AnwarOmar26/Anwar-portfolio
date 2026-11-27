# Anwar Omar — Portfolio

A personal portfolio built with Next.js, React, TypeScript, Tailwind CSS, and GSAP. Includes project pages, downloadable CVs, responsive artwork, and scroll animations with reduced-motion support.

## Development

Requires Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Production and verification

```sh
npm run build
node scripts/check-export.mjs
```

The build generates a standalone static website in `out/`. No server or database is required. Serve that directory with a static HTTP server; `next start` does not serve static exports.

For the browser animation regression check, install Chrome or Edge and run `node scripts/check-hero-skills.mjs`.

## Hosting

Deploy this repository as its own Cloudflare Pages or Vercel project. Use the repository root, build command `npm run build`, and static output directory `out`. Install dependencies using `npm ci`.

Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS address in the hosting dashboard before building, for example `https://your-domain.com`. This supplies the canonical site address and sitemap; the default is the existing https://anwaromar.pages.dev address. Rebuild after changing it.

Start with the host's provided address, then attach a separately registered custom domain using the DNS records shown by the host. Domain availability and registration costs are separate from hosting.

## Content

Edit profile details, skills, and projects in `src/data/portfolio.ts`. Public assets are in `public/`. Downloadable CVs are the prepared public copies; original source CVs and local working files are excluded from Git.

Some project artwork is illustrative interface imagery. Inclusion does not imply that a pictured application is publicly deployed. Asset preparation scripts are optional maintainer utilities and may require original local inputs; they are not needed to build the site.
## Heir of Nothing upgrade

The homepage includes a standalone cinematic game section and a dedicated static route at /projects/heir-of-nothing/. The real teaser is local and is requested only after Play is selected. Native controls support volume, seeking, fullscreen, and keyboard playback; the dialog supports Escape, focus restoration, and replay. Generated imagery is labeled as concept art.

Run `node scripts/check-game-upgrade.mjs` after building to verify the game section, video behavior, themes, and mobile layout. Asset provenance and the final prompt set are recorded in `scripts/game-art-manifest.json`. Local PNG source artwork is kept in ignored `output/heir/`; optimized WebP assets and the MP4 are in `public/game/heir-of-nothing/`.

The GitHub showcase uses locally stored metadata reviewed against the public profile and repository READMEs on 2026-11-27. Only Transformers Architecture is featured there; the Java RMI repository is linked from its existing case study. Skill notes distinguish documented work from the broader profile toolkit. No runtime GitHub requests are used.

The game presentation now uses a memory-loss-only public premise. Run `node scripts/check-game-spoilers.mjs` after building to verify exported copy/metadata and the unchanged official teaser. The cinematic homepage timeline is reversible and uses no pinning or added scroll distance; mobile and reduced-motion presentations are simplified.
