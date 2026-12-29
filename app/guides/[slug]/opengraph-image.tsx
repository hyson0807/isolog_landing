import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { GUIDES, getGuide } from "@/content/guides";

// One share image per guide, drawn at build time: the guide's cover photo with
// the same short headline the page prints on it.
export const alt = "IsoLog isotretinoin guide";
export const size = { width: 1200, height: 630 };
// Keep in step with the type set for this path in public/_headers.
export const contentType = "image/jpeg";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const guide = getGuide((await params).slug);
  if (!guide) return new Response(null, { status: 404 });
  const [font, icon, photo] = await Promise.all([
    readFile(join(process.cwd(), "assets/InstrumentSans-Medium.ttf")),
    readFile(join(process.cwd(), "public/icon-192.png"), "base64"),
    readFile(join(process.cwd(), `assets/guides/${guide.cover.photo}.jpg`), "base64"),
  ]);

  const png = new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          color: "#ffffff",
          fontFamily: "Instrument Sans",
        }}
      >
        <img
          src={`data:image/jpeg;base64,${photo}`}
          alt=""
          width={1200}
          height={675}
          style={{ position: "absolute", top: -22, left: 0 }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            padding: 72,
            backgroundImage:
              "linear-gradient(to top, rgba(0,0,0,0.82), rgba(0,0,0,0.38) 55%, rgba(0,0,0,0.05))",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 34 }}>
            <img
              src={`data:image/png;base64,${icon}`}
              alt=""
              width={56}
              height={56}
              style={{ borderRadius: 12 }}
            />
            IsoLog
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 22,
              fontSize: 84,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
            }}
          >
            {guide.cover.text.split("\n").map((line) => (
              <div key={line} style={{ display: "flex" }}>
                {line}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Instrument Sans", data: font, weight: 500, style: "normal" }],
    },
  );

  // A photo as PNG is over 1 MB, which some apps refuse to preview.
  const jpg = await sharp(Buffer.from(await png.arrayBuffer()))
    .jpeg({ quality: 82 })
    .toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { "content-type": contentType } });
}
