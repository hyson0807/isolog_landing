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

const screens = (await readdir("public/app")).filter((f) => /\.(jpg|png)$/.test(f));
const sources = ["logo.png", ...screens.map((f) => `app/${f}`)];

await rm("public/img", { recursive: true, force: true });
await Promise.all(
  sources.flatMap((source) =>
    widths.map(async (width) => {
      const out = `public/img/${source.replace(/\.\w+$/, "")}-${width}.webp`;
      await mkdir(dirname(out), { recursive: true });
      await sharp(`public/${source}`)
        .resize({ width, withoutEnlargement: true })
        // Screenshots carry small text that softens at lower quality
        .webp({ quality: 90 })
        .toFile(out);
    }),
  ),
);
console.log(`Made ${sources.length * widths.length} images in public/img`);
