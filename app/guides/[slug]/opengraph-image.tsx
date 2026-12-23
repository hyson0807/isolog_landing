import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { GUIDES, getGuide } from "@/content/guides";

// One share image per guide, drawn at build time from its h1.
export const alt = "IsoLog isotretinoin guide";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const guide = getGuide((await params).slug);
  const [font, icon] = await Promise.all([
    readFile(join(process.cwd(), "assets/InstrumentSans-Medium.ttf")),
    readFile(join(process.cwd(), "public/icon-192.png"), "base64"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#f4f4f2",
          color: "#161b2e",
          fontFamily: "Instrument Sans",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 36 }}>
          <img
            src={`data:image/png;base64,${icon}`}
            alt=""
            width={64}
            height={64}
            style={{ borderRadius: 14 }}
          />
          IsoLog
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 76,
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
          }}
        >
          {guide?.h1}
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#4a5162" }}>
          Isotretinoin guides with sources, isolog.app
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Instrument Sans", data: font, weight: 500, style: "normal" }],
    },
  );
}
