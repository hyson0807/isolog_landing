import Image from "next/image";
import Phone from "./Phone";

const STEPS = [
  {
    title: "Start with one dose",
    body: "Set your dose and schedule once. Already halfway through? IsoLog can fill in the past days for you.",
  },
  {
    title: "One tap a day, and the record keeps itself",
    body: "Taken days turn green and your total goes up. Tap a past day to fix it.",
  },
  {
    title: "Walk in with the numbers",
    body: "Your total, your goal and your skin log, ready when your dermatologist asks how it has been going.",
  },
];

const STOPS = ["First dose", "Every day", "Before a visit", "Last dose"];

// One pinned scene: the hero phone stays while the course goes from the first
// dose to the last. motion.ts moves everything marked with data-m.
export default function Course() {
  return (
    <section id="tracking" className="course" data-m="course">
      {/* Google still lists the old #features and #progress links. */}
      <span id="features" aria-hidden />
      <span id="progress" aria-hidden />
      <div className="stage" data-m="stage">
        <canvas data-m="field" aria-hidden />

        <div className="finish" data-m="finish">
          <div className="halo" />
          <div>
            <p className="mg" aria-hidden>
              <b data-m="mgFinal">6,000</b>
              <span>mg</span>
            </p>
            <h2>Every dose you took, counted</h2>
            <p className="fine">
              An example course. Your own goal is the one you set with your
              prescriber.
            </p>
          </div>
        </div>

        <div className="phone" data-m="phone">
          <Phone
            src="/app/home.jpg"
            alt="IsoLog home screen: today's 30 mg dose with a check-in button, this week's dose days, and a treatment total of 2,160 mg"
            preload
            sizes="330px"
          >
            <Image
              src="/app/calendar.jpg"
              alt="IsoLog calendar for December 2026 with taken days in green, scheduled days in orange and a drinking plan on the 25th"
              fill
              sizes="330px"
              className="over"
              data-m="calendar"
            />
            <Image
              src="/app/dosage.jpg"
              alt="IsoLog tracking screen: 2,160 mg total dosage on a three-month chart, 36% of a 6,000 mg goal"
              fill
              sizes="330px"
              className="over"
              data-m="dosage"
            />
            <div className="dim" data-m="dim" />
          </Phone>
          {/* Cards lifted out of the two screenshots */}
          <div className="lift" data-m="liftDose" aria-hidden>
            <Image src="/app/home.jpg" alt="" width={828} height={1800} sizes="640px" />
          </div>
          <div className="lift" data-m="liftGoal" aria-hidden>
            <Image src="/app/dosage.jpg" alt="" width={828} height={1800} sizes="414px" />
          </div>
        </div>

        {STEPS.map((s) => (
          <div key={s.title} className="copy" data-m-step>
            <h2>{s.title}</h2>
            <p>{s.body}</p>
          </div>
        ))}

        <div className="count" data-m="count" aria-hidden>
          <p className="mg">
            <b data-m="mg">30</b>
            <span>mg</span>
          </p>
          <p className="cap">One capsule, one day</p>
        </div>
        <ol className="stops" data-m="stops" aria-hidden>
          {STOPS.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}
