import StoreBadges from "@/components/StoreBadges";

// The phone and the capsules under it belong to Course, which starts here and
// carries them into the next scene.
export default function Hero() {
  return (
    <section aria-label="IsoLog introduction" className="hero">
      <h1>Track every dose of your Accutane course</h1>
      <p>The isotretinoin tracker that takes one tap a day.</p>
      <StoreBadges size="sm" className="badges" />
    </section>
  );
}
