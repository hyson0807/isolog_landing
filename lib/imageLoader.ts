import type { ImageLoaderProps } from "next/image";

/**
 * "/app/home.jpg" at 512px -> "/img/app/home-512.webp?v=<commit>" (scripts/build-images.mjs).
 * The version makes browsers fetch images again after a deploy, so a changed
 * image shows up and a 404 saved while a deploy spread is not reused.
 */
export default function imageLoader({ src, width }: ImageLoaderProps) {
  return `/img${src.replace(/\.\w+$/, "")}-${width}.webp?v=${process.env.ASSET_VERSION}`;
}
