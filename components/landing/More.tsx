import Reveal from "@/components/Reveal";

const ITEMS = [
  {
    title: "Curated articles",
    body: "Reading on dosing, side effects and skin care, collected in one place. Save the ones you want to come back to.",
  },
  {
    title: "A mini game",
    body: "A block-stacking game with a few plays a day and a global ranking.",
  },
  {
    title: "Home screen widgets",
    body: "Today's dose, this week and your month on the iPhone home screen, with IsoLog Pro.",
  },
  {
    title: "Backup and sync",
    body: "Sign in with Apple or Google to keep your records across devices, with IsoLog Pro.",
  },
];

export default function More() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <h2 className="text-3xl font-medium leading-[1.1] tracking-[-0.02em] text-ink md:text-[2.5rem]">
            Also in the app
          </h2>
          <dl className="mt-10 grid gap-8 sm:grid-cols-2 md:mt-12 md:gap-6 lg:grid-cols-4">
            {ITEMS.map((item) => (
              <div key={item.title} className="border-t border-line pt-5">
                <dt className="text-lg font-medium text-ink">{item.title}</dt>
                <dd className="mt-2 leading-relaxed text-ink-2">{item.body}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
