import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // app screenshots carry small text that softens at the default q75
    qualities: [75, 90],
  },
};

export default nextConfig;
