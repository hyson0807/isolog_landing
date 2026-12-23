import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import KeepReading from "@/components/guides/KeepReading";
import { GUIDES } from "@/content/guides";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="mx-auto max-w-3xl px-5 py-16 sm:px-8 lg:py-20">
          <h1 className="text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-ink sm:text-5xl">
            This page does not exist
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-2">
            The address may have changed. Try the{" "}
            <Link
              href="/"
              className="text-brand-ink underline decoration-brand-ink/30 underline-offset-4"
            >
              IsoLog home page
            </Link>{" "}
            or one of these guides.
          </p>
        </section>
        <KeepReading guides={GUIDES.slice(0, 4)} title="Popular guides" />
      </main>
      <Footer />
    </>
  );
}
