"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type GuideCardInfo = { slug: string; title: string; summary: string; photo: string };

function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden>
      <path d={back ? "M19 12H5m6-6-6 6 6 6" : "M5 12h14m-6-6 6 6-6 6"} />
    </svg>
  );
}

export default function GuideRail({ guides, total }: { guides: GuideCardInfo[]; total: number }) {
  const rail = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const update = () =>
      setEdge({
        start: el.scrollLeft < 4,
        end: el.scrollLeft + el.clientWidth > el.scrollWidth - 4,
      });
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const slide = (by: 1 | -1) => {
    const el = rail.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: by * (card.offsetWidth + 20), behavior: still ? "auto" : "smooth" });
  };

  return (
    <section id="guides" className="guides">
      <div className="head">
        <div>
          <h2>Guides for the questions in between</h2>
          <p>Plain answers about Accutane and isotretinoin, each with its sources.</p>
        </div>
        <div className="arrows">
          <button type="button" aria-label="Previous guides" disabled={edge.start} onClick={() => slide(-1)}>
            <Arrow back />
          </button>
          <button type="button" aria-label="More guides" disabled={edge.end} onClick={() => slide(1)}>
            <Arrow />
          </button>
        </div>
      </div>
      <ul className="rail" ref={rail}>
        {guides.map((g) => (
          <li key={g.slug}>
            <Link href={`/guides/${g.slug}`}>
              <Image
                src={`/guides/${g.photo}.jpg`}
                alt=""
                width={1536}
                height={864}
                sizes="(min-width: 1101px) 45vw, (min-width: 641px) 60vw, 80vw"
              />
              <b>{g.title}</b>
              <span>{g.summary}</span>
            </Link>
          </li>
        ))}
        <li className="all">
          <Link href="/guides">
            <b>All isotretinoin guides</b>
            <span>{total} guides</span>
          </Link>
        </li>
      </ul>
    </section>
  );
}
