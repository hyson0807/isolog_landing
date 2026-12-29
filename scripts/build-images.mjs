// Makes the resized WebP files that lib/imageLoader.ts points to.
// Runs before `npm run dev` and `npm run build`. Output is not committed.
import { mkdir, readdir, readFile, rm } from "node:fs/promises";
import { dirname } from "node:path";
import sharp from "sharp";

// One list of widths: read it from the Next config instead of repeating it.
const config = await readFile("next.config.ts", "utf8");
const widths = ["imageSizes", "deviceSizes"].flatMap((key) => {
  const list = config.match(new RegExp(`${key}: \\[([\\d, ]+)\\]`));
  if (!list) throw new Error(`${key} not found in next.config.ts`);
  return list[1].split(",").map(Number);
});

const jpgs = async (dir) => (await readdir(dir)).filter((f) => /\.(jpg|png)$/.test(f));
// [file, path under public/img without the extension, WebP quality].
// Guide photos live in assets/, so the originals are not deployed.
const sources = [
  ["public/logo.png", "logo", 90],
  // Screenshots carry small text that softens at lower quality
  ...(await jpgs("public/app")).map((f) => [`public/app/${f}`, `app/${f}`, 90]),
  ...(await jpgs("assets/guides")).map((f) => [`assets/guides/${f}`, `guides/${f}`, 76]),
];

await rm("public/img", { recursive: true, force: true });
await Promise.all(
  sources.flatMap(([file, name, quality]) =>
    widths.map(async (width) => {
      const out = `public/img/${name.replace(/\.\w+$/, "")}-${width}.webp`;
      await mkdir(dirname(out), { recursive: true });
      await sharp(file)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality })
        .toFile(out);
    }),
  ),
);
console.log(`Made ${sources.length * widths.length} images in public/img`);
