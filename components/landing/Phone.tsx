import Image from "next/image";

// A current IsoLog screenshot inside an iPhone-style frame: a thin black
// bezel, a titanium rim and the side buttons. Every measure is in `cqw`
// (percent of the phone's own width), so the frame keeps its proportions at
// any size — set the width through `className`.
export default function Phone({
  src,
  alt,
  className = "",
  sizes = "320px",
  preload = false,
  children,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  /** Set on the first-screen phone only: preloads it at high priority. */
  preload?: boolean;
  /** Drawn on the screen, above the screenshot. */
  children?: React.ReactNode;
}) {
  const button = "absolute w-[0.7cqw] rounded-[0.35cqw] bg-[#b9bac0]";
  return (
    <div className={`@container ${className}`}>
      <div className="relative">
        {/* Side buttons, tucked behind the rim */}
        <span aria-hidden className={`${button} -left-[1.15cqw] top-[25cqw] h-[5.5cqw]`} />
        <span aria-hidden className={`${button} -left-[1.15cqw] top-[35cqw] h-[10cqw]`} />
        <span aria-hidden className={`${button} -left-[1.15cqw] top-[47.5cqw] h-[10cqw]`} />
        <span aria-hidden className={`${button} -right-[1.15cqw] top-[40cqw] h-[16cqw]`} />

        <div className="relative rounded-[16.6cqw] bg-[#0c0c0e] p-[1.5cqw] shadow-[0_0_0_0.65cqw_#d6d7db,0_0_0_0.8cqw_#a9aab0,0_2px_4px_rgba(22,27,46,0.08),0_28px_48px_-20px_rgba(22,27,46,0.28)]">
          <div className="relative aspect-[828/1800] overflow-hidden rounded-[15.1cqw] bg-white">
            <Image
              src={src}
              alt={alt}
              fill
              sizes={sizes}
              quality={90}
              preload={preload}
              fetchPriority={preload ? "high" : undefined}
              className="object-cover"
            />
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
