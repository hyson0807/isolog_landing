import Image from "next/image";

// Cover photo with a short headline printed on it. The headline repeats the
// title next to it, so it is hidden from screen readers. Text sizes are in
// `cqw`, so the cover looks the same on a card and at the top of an article.
export default function GuideCover({
  photo,
  alt,
  text,
  sizes,
  preload = false,
  className = "",
}: {
  photo: string;
  alt: string;
  text: string;
  sizes: string;
  preload?: boolean;
  className?: string;
}) {
  return (
    <div className={`@container relative aspect-video overflow-hidden bg-ink ${className}`}>
      <Image
        src={`/guides/${photo}.jpg`}
        alt={alt}
        fill
        sizes={sizes}
        preload={preload}
        fetchPriority={preload ? "high" : undefined}
        className="object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-t from-black/75 via-black/30 via-45% to-transparent to-80%"
      />
      <div aria-hidden className="absolute inset-x-[8cqw] bottom-[8cqw] text-white">
        <span className="block text-[3.6cqw] font-medium">IsoLog</span>
        <span className="mt-[1.2cqw] block whitespace-pre-line text-[7.4cqw] font-semibold leading-[1.14] tracking-[-0.02em]">
          {text}
        </span>
      </div>
    </div>
  );
}
