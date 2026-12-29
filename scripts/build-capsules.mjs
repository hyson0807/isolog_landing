// Draws the 3D capsule of the home page at 32 tilts into one sheet, so phones
// do not have to render it. Run by hand after changing the look; the output
// (public/capsules.webp) is committed.
//   node scripts/build-capsules.mjs
import sharp from "sharp";

// Keep in sync with components/landing/motion.ts
const FRAMES = 32;
const COLS = 8;
const CELL = 144;

const SS = 3; // supersampling, for smooth edges
const ANGLE = -0.62; // on-screen angle of the capsule, in radians
const HALF = 0.52;
const RADIUS = 0.36;
const SEAM = 0.04;
const LIGHT = [-0.42, -0.72, 0.55];
const GLOSS = [-0.24, -0.41, 0.88];

function render(tilt) {
  const n = CELL * SS;
  const px = Buffer.alloc(n * n * 4);
  const ax = Math.cos(tilt) * Math.cos(ANGLE);
  const ay = Math.cos(tilt) * Math.sin(ANGLE);
  const az = Math.sin(tilt);
  const nearest = (x, y, z) => {
    const t = x * ax + y * ay + z * az;
    const k = Math.max(-HALF, Math.min(HALF, t));
    return { t, d: [x - ax * k, y - ay * k, z - az * k] };
  };
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) / n) * 2 - 1;
      const y = ((j + 0.5) / n) * 2 - 1;
      let z = 1.05;
      let hit = null;
      for (let step = 0; step < 60 && z > -1; step++) {
        const p = nearest(x, y, z);
        const len = Math.hypot(...p.d);
        // The coral half is the cap, so it is slightly wider.
        const dist = len - (p.t < SEAM ? RADIUS * 1.05 : RADIUS);
        if (dist < 0.002) {
          hit = { t: p.t, n: p.d.map((v) => v / len) };
          break;
        }
        z -= dist * 0.95;
      }
      if (!hit) continue;
      const dot = (v) => hit.n[0] * v[0] + hit.n[1] * v[1] + hit.n[2] * v[2];
      const diffuse = Math.max(0, (dot(LIGHT) + 0.45) / 1.45);
      const gloss = Math.max(0, dot(GLOSS)) ** 26 * 0.55;
      const rim = (1 - Math.max(0, hit.n[2])) ** 3 * 0.08;
      const coral = hit.t < SEAM;
      const lo = coral ? [206, 72, 38] : [206, 164, 138];
      const hi = coral ? [255, 146, 108] : [255, 240, 226];
      const seam = !coral && hit.t < 0.1 ? 0.9 : 1;
      const o = (j * n + i) * 4;
      for (let c = 0; c < 3; c++) {
        px[o + c] = Math.min(255, (lo[c] + (hi[c] - lo[c]) * diffuse) * seam + 255 * (gloss + rim));
      }
      px[o + 3] = 255;
    }
  }
  return sharp(px, { raw: { width: n, height: n, channels: 4 } }).resize(CELL).png().toBuffer();
}

const frames = await Promise.all(
  Array.from({ length: FRAMES }, (_, i) => render(-0.15 + (i * 1.035) / (FRAMES - 1))),
);
await sharp({
  create: { width: COLS * CELL, height: (FRAMES / COLS) * CELL, channels: 4, background: "#0000" },
})
  .composite(frames.map((input, i) => ({ input, left: (i % COLS) * CELL, top: Math.floor(i / COLS) * CELL })))
  .webp({ quality: 86, alphaQuality: 95 })
  .toFile("public/capsules.webp");
console.log(`Made public/capsules.webp (${FRAMES} frames)`);
