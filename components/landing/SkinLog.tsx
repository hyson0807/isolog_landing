"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const STATES = [
  { label: "Clear", src: "/app/skin-clear.png" },
  { label: "A few spots", src: "/app/skin-few.png" },
  { label: "Getting worse", src: "/app/skin-worse.png" },
];

// The skin choices of the app. They take turns until someone picks one.
export default function SkinLog() {
  const [active, setActive] = useState(1);
  const [picked, setPicked] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (picked || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const io = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      if (entry.isIntersecting) {
        timer = window.setInterval(() => setActive((i) => (i + 1) % STATES.length), 2200);
      }
    });
    if (box.current) io.observe(box.current);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, [picked]);

  return (
    <>
      <div className="skin" ref={box} aria-hidden>
        {STATES.map((s, i) => (
          <Image
            key={s.label}
            src={s.src}
            alt=""
            width={340}
            height={340}
            className={i === active ? "on" : undefined}
          />
        ))}
      </div>
      <div className="seg" role="group" aria-label="Breakouts today">
        {STATES.map((s, i) => (
          <button
            key={s.label}
            type="button"
            aria-pressed={i === active}
            onClick={() => {
              setPicked(true);
              setActive(i);
            }}
          >
            {s.label}
          </button>
        ))}
      </div>
    </>
  );
}
