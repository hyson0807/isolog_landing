import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // app screenshots carry small text that softens at the default q75
    formats: ["image/avif", "image/webp"],
    // 512 covers the 248px phone frames on 2x screens; without it they jump to 640
    imageSizes: [32, 48, 64, 96, 128, 256, 384, 512],
    qualities: [75, 90],
  },
};

export default nextConfig;
