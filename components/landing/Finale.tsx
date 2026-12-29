import Link from "next/link";
import Footer from "@/components/Footer";
import StoreBadges from "@/components/StoreBadges";

// Download section and footer share the last screen, so scrolling to the end
// shows both in full.
export default function Finale() {
  return (
    <div id="download" className="finale">
      {/* Old links to sections that now live on /faq */}
      <span id="pricing" aria-hidden />
      <span id="faq" aria-hidden />
      <section className="last" data-m="last">
        <canvas data-m="lastField" aria-hidden />
        <div className="cta" data-m="cta">
          <h2>Start with today&apos;s dose</h2>
          <p>
            Free for the whole course.{" "}
            <Link href="/faq#plans">Pro is optional.</Link>
          </p>
          <StoreBadges size="sm" className="badges" />
          <p className="more">
            Made by someone still taking it.{" "}
            <Link href="/accutane-tracker#personal-note">Read the story</Link>
            <br />
            Questions first? <Link href="/faq">See the FAQ</Link>
          </p>
        </div>
      </section>
      <Footer compact />
    </div>
  );
}
