import sharp from "sharp";
for (const name of process.argv.slice(2)) {
  for (const width of [800,1600]) {
    await sharp(`output/heir/${name}.png`).resize({width,withoutEnlargement:true}).webp({quality:83}).toFile(`public/game/heir-of-nothing/${name}-${width}.webp`);
  }
}
await sharp("output/heir/frame-3.png").webp({quality:90}).toFile("public/game/heir-of-nothing/teaser-poster.webp");