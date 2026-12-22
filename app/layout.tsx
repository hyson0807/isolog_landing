import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";
import RedditPixel from "@/components/RedditPixel";
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/constants";
import { OG_BASE } from "@/lib/seo";

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "IsoLog — Isotretinoin & Accutane Tracker for Acne Treatment",
    template: "%s | IsoLog",
  },
  description: SITE_DESCRIPTION,
  applicationName: "IsoLog",
  // No `alternates.canonical` here on purpose: it would be inherited by every
  // page, so any page that forgot to override it would self-canonicalize to the
  // homepage and drop out of the index. Each page declares its own.
  itunes: {
    appId: "6756465278",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    ...OG_BASE,
    type: "website",
    url: SITE_URL,
    title: "IsoLog — Isotretinoin & Accutane Tracker for Acne Treatment",
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "IsoLog — Isotretinoin & Accutane Tracker for Acne Treatment",
    description: SITE_DESCRIPTION,
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#f4f4f2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${instrument.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {children}
        <RedditPixel />
      </body>
    </html>
  );
}
