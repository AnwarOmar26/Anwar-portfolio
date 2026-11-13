import sharp from "sharp";
import path from "node:path";

const names = process.argv.slice(2);
if (!names.length) throw new Error("Supply project artwork names without the .png extension");
for (const name of names) {
  if (!/^[a-z0-9-]+$/.test(name)) throw new Error("Invalid artwork name");
  const input = path.join("output", "imagegen", `${name}.png`);
  const variants = [480, 800, 1200, 1600];
  for (const width of variants) {
    const suffix = width === 1600 ? "" : `-${width}`;
    const output = path.join("public", "projects", `${name}${suffix}.webp`);
    await sharp(input).resize({ width, withoutEnlargement: true }).webp({ quality: width === 1600 ? 88 : 85 }).toFile(output);
  }
  console.log(`Prepared ${name}: four responsive WebP sizes`);
}
