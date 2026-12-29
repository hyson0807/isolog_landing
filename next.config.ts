import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is static: `next build` writes plain files to out/, and
  // Cloudflare serves them without running any server code.
  output: "export",
  images: {
    // Resized copies are made at build time by scripts/build-images.mjs,
    // which reads the widths below from this file.
    loader: "custom",
    loaderFile: "./lib/imageLoader.ts",
    // 512 covers the 248px phone frames on 2x screens; without it they jump to 640
    imageSizes: [32, 48, 64, 96, 128, 256, 384, 512],
    // Screenshots are 828px wide. 1200 is for the guide photos, which span the
    // article column (704px) on 2x screens
    deviceSizes: [640, 828, 1200],
  },
};

export default nextConfig;
