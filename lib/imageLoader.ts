import type { ImageLoaderProps } from "next/image";

/** "/app/home.jpg" at 512px -> "/img/app/home-512.webp" (scripts/build-images.mjs) */
export default function imageLoader({ src, width }: ImageLoaderProps) {
  return `/img${src.replace(/\.\w+$/, "")}-${width}.webp`;
}
