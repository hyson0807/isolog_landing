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
          <p>Free for the whole course.</p>
          <StoreBadges size="sm" className="badges" />
        </div>
      </section>
      <Footer />
    </div>
  );
}
