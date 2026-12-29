import Image from "next/image";
import Phone from "./Phone";
import SkinLog from "./SkinLog";

// Sample content only.
const ANSWERS = [
  { name: "Week8onIso", text: "Balm before bed, every single night" },
  { name: "LipBalmAddict", text: "A humidifier next to my bed" },
];

export default function Gallery() {
  return (
    <section className="gallery" data-m="gallery" aria-label="More in the app">
      <div className="track">
        <div className="panels">
          <article id="community" className="panel community">
            <h2>Answer the daily question, then read everyone else&apos;s</h2>
            <div className="feed" data-m="feed">
              <Phone
                src="/app/community.jpg"
                alt="IsoLog community feed with experience posts, questions and a Daily Q tab"
                sizes="400px"
              />
            </div>
            <div className="question" data-m="question">
              <small>Daily question</small>
              <b>What got your lips through this week?</b>
              <ul>
                {ANSWERS.map((a) => (
                  <li key={a.name}>
                    {a.text}
                    <span>{a.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <article className="panel skinlog">
            <h2>A skin log next to every dose</h2>
            <SkinLog />
          </article>

          <article className="panel drinks">
            <h2>Drinking plans, flagged early</h2>
            <div className="cal">
              <Image
                src="/app/calendar.jpg"
                alt="IsoLog calendar with a drinking plan on December 25 and the days around it marked"
                width={828}
                height={1800}
                sizes="(min-width: 1101px) 42vw, (min-width: 641px) 80vw, 160vw"
              />
            </div>
            <div className="plan" data-m="plan">
              <p className="date">
                <small>DEC</small>
                25
              </p>
              <p>
                <b>Holiday party</b>
                Skip doses Dec 21 – Dec 29
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
