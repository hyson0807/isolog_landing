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
    // Screenshots are 828px wide. 1200 and 1536 are for the guide photos:
    // cards take a third of the screen, article covers all of it
    deviceSizes: [640, 828, 1200, 1536],
  },
};

export default nextConfig;
