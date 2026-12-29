import Image from "next/image";

// A real Iso conversation from the app, set in HTML so it stays readable at
// any size.
export default function Iso() {
  return (
    <section id="iso" className="iso" data-m="iso">
      <div className="inner" data-m="isoInner">
        <div className="about">
          <Image
            src="/app/iso-dark.png"
            alt="Iso, a small capsule-shaped character"
            width={150}
            height={150}
            className="who"
          />
          <h2>Iso already knows your dose</h2>
          <p className="lead">
            Iso is the AI assistant inside IsoLog. Ask about a drinking plan,
            dry lips or a side effect, and it answers with your last four weeks
            of logs in view.
          </p>
          <p className="fine">
            Iso is in beta. It is an AI, not a doctor, and it won&apos;t set
            your dose or diagnose anything.
          </p>
        </div>
        {/* On phones the conversation moves up inside this box, like in the app. */}
        <div className="chatbox" data-m="chatBox">
          <div className="chat" data-m="chat">
            <p className="me">Friend&apos;s wedding in 12 days. Can I have a drink?</p>
            <p className="ai">
              I see the wedding on your calendar. At 30 mg a day, alcohol adds
              extra load on your liver, so most prescribers ask you to keep it
              minimal.
            </p>
            <p className="me">What should I ask at my next visit?</p>
            <div className="ai">
              <p>Try these:</p>
              <ol>
                <li>Is an occasional drink okay at 30 mg?</li>
                <li>Should I check my liver levels first?</li>
                <li>Anything besides lip balm for dry lips?</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
