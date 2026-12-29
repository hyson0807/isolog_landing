import Image from "next/image";

const WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// Nine o'clock: the reminder arrives and today gets checked off. The words in
// the notification are the ones the app sends.
export default function Night() {
  return (
    <section className="night" data-m="night">
      <div className="nstage">
        <p className="clock" data-m="clock" aria-hidden>
          <span data-m="time">9:00</span>
          <small>PM</small>
        </p>
        <div className="note" data-m="note">
          <Image src="/logo.png" alt="" width={40} height={40} />
          <p>
            <b>Day 85</b>
            Taken today&apos;s dose? Check it off.
          </p>
          <span>now</span>
        </div>
        <ol className="week" data-m="week" aria-hidden>
          {WEEK.map((d, i) => (
            <li key={d} className={i === 0 ? "today" : undefined}>
              {d}
              <i>{13 + i}</i>
            </li>
          ))}
        </ol>
        <h2 data-m="nightTitle">One reminder, at the time you pick</h2>
        <p className="sub" data-m="nightBody">
          Already logged today? Then it stays quiet.
        </p>
      </div>
    </section>
  );
}
