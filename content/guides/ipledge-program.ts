import type { Guide } from "./types";

const guide: Guide = {
  slug: "ipledge-program",
  category: "Basics",
  published: "2026-12-24",
  updated: "2026-12-29",
  title: "iPLEDGE Rules: What Changed in November 2026",
  h1: "iPLEDGE explained, and what changed in November 2026",
  description:
    "The iPLEDGE rules for isotretinoin (Accutane) changed on November 15, 2026. See what is new for home pregnancy tests, missed pickups and monthly steps.",
  summary: "Home pregnancy tests, missed pickups, and what stays the same.",
  cover: {
    photo: "ipledge-cover",
    alt: "A pharmacist handing a plain white paper bag across a counter",
    text: "iPLEDGE changed.\nHere is what is new",
  },
  takeaways: [
    "Since November 15, 2026, home pregnancy tests are allowed during and after treatment if your prescriber agrees.",
    "Missing your first 7-day pickup no longer means a 19-day wait.",
    "Tests before you start still happen in a medical setting, and everyone still has to enroll.",
  ],
  intro: [
    "If you started isotretinoin a year ago, you may remember a prescription that expired on day eight and a **19-day lockout** after it. That rule is gone. So are a few others, and many leaflets and websites still describe the old version. Here is how iPLEDGE works now, starting with what to do before your first box.",
  ],
  sections: [
    {
      h: "What iPLEDGE is for",
      body: [
        "Isotretinoin can cause severe birth defects. iPLEDGE is the program the FDA requires to **keep the medicine away from pregnancy**. Prescribers, pharmacies and patients all have to be enrolled before isotretinoin can be dispensed. That includes men and anyone who cannot become pregnant.",
        "It is a US program. Other countries run their own rules for the same medicine, often sold there as [Roaccutane or another brand](/guides/accutane-vs-roaccutane).",
      ],
    },
    {
      h: "Before your first prescription",
      body: [
        "You cannot sign yourself up. Your prescriber enrolls you, and what comes next depends on whether you can become pregnant.",
        {
          table: {
            caption: "What to expect before you start",
            head: ["Step", "If you can become pregnant", "If you cannot"],
            rows: [
              ["Enrollment", "Your prescriber enrolls you.", "Your prescriber enrolls you."],
              [
                "Pregnancy tests",
                "Two negative tests at least 30 days apart, in a medical setting.",
                "None.",
              ],
              [
                "Birth control",
                "Two forms together, starting one month before, or no sexual contact that could lead to pregnancy.",
                "Not required.",
              ],
              [
                "Earliest start",
                "About a month after your first visit.",
                "As soon as you are enrolled and any blood tests are back.",
              ],
              [
                "Every month after",
                "A pregnancy test, a few questions to answer in iPLEDGE, and pickup within 7 days of the test.",
                "Your prescription. There is no pickup window now.",
              ],
            ],
          },
        },
        "If you can become pregnant, **plan for that first month**. Asking about birth control at your first visit, rather than the second, can save you weeks. The steps come from the [American Academy of Dermatology](src:aadSkin) and the [US label](src:label).",
      ],
    },
    {
      h: "What changed on November 15, 2026",
      body: [
        {
          photo: "ipledge-home",
          alt: "A sealed test pouch, a small timer and a folded leaflet on a bathroom counter",
          caption: "Home tests are now a permanent option during and after treatment, if your prescriber permits them.",
        },
        {
          table: {
            caption: "iPLEDGE rules before and after November 15, 2026",
            head: ["Topic", "Before", "Rule now"],
            rows: [
              [
                "Pregnancy tests before treatment",
                "In a medical setting.",
                "No change. Still in a medical setting.",
              ],
              [
                "Pregnancy tests during and after treatment",
                "Home tests allowed only under a temporary FDA policy, from October 2023.",
                "Home tests are part of the program, if your prescriber permits them.",
              ],
              [
                "Missed first 7-day pickup (can become pregnant)",
                "A 19-day wait before the repeat test.",
                "Repeat the test right away. If you have not started isotretinoin, it must be done in a medical setting.",
              ],
              [
                "Pickup window (cannot become pregnant)",
                "30 days from the office visit.",
                "Removed.",
              ],
              [
                "Counseling record (cannot become pregnant)",
                "Entered in the system every month.",
                "Entered at enrollment only.",
              ],
            ],
          },
        },
        "The [FDA approved these changes](src:fdaIpledgeApproval) on February 9, 2026. They were due in August and then moved to November. If you were already enrolled, you **keep your existing account** and do not need to enroll again.",
      ],
    },
    {
      h: "What has not changed",
      body: [
        {
          ul: [
            "Isotretinoin **must never be taken during pregnancy**.",
            "Pregnancy testing continues every month for people who can become pregnant. Only the place it can happen has changed.",
            "If you can become pregnant, you still collect each prescription **within 7 days** of your pregnancy test.",
            "Do not donate blood during treatment or for [one month after your last dose](/guides/how-long-does-accutane-stay-in-your-system).",
          ],
        },
      ],
    },
    {
      h: "Making the 7 days work",
      body: [
        {
          photo: "ipledge-week",
          alt: "A hand placing a round orange sticker in a blank week planner",
        },
        "If you can become pregnant, each month is a small chain: test, prescriber, pharmacy. The clock starts **at the test**, so a pharmacy that has to order your capsules in can use up most of the window.",
        {
          ul: [
            "**Call the pharmacy before you test** and ask whether your strength is in stock.",
            "Book the test early in the week, so a weekend does not take two of your seven days.",
            "Put the test and the last pickup day in your calendar together.",
          ],
        },
        "If you miss the window anyway, contact your prescriber and **repeat the test right away**. There is no waiting period now.",
      ],
    },
    {
      h: "Logging in and getting help",
      body: [
        "Patients sign in at ipledgeprogram.com. For account problems, the [FDA lists](src:fdaIpledgeQa) the iPLEDGE contact center as **866-495-0654**. If a problem could cost you your 7 days, tell your prescriber's office the same day.",
      ],
    },
  ],
  next: "accutane-blood-tests",
  app: {
    h: "iPLEDGE covers the pickup. This covers the days",
    text: "IsoLog is a separate app and is **not connected to iPLEDGE**, so it cannot sign you in or complete a monthly step. It does the other half: reminders on your dose days, and a record to bring to the [monthly check-up](/guides/accutane-blood-tests).",
    screen: "home",
  },
  faqs: [
    {
      q: "Can I take my iPLEDGE pregnancy test at home?",
      a: "During and after treatment, yes, if your prescriber permits it. The FDA first allowed this temporarily in October 2023, and it became part of the program on November 15, 2026. The tests before you start still have to be done in a medical setting.",
    },
    {
      q: "What happens if I miss my 7-day iPLEDGE window?",
      a: "Under the rules in force since November 15, 2026, you can repeat the pregnancy test right away, with no extra waiting period. If you have not started isotretinoin yet, that repeat test must be done in a medical setting. Contact your prescriber to arrange it.",
    },
    {
      q: "How long does it take to start Accutane with iPLEDGE?",
      a: "If you can become pregnant, about a month, because you need two negative pregnancy tests at least 30 days apart and a month of birth control first. If you cannot become pregnant, you can start once your prescriber has enrolled you and any blood tests are back.",
    },
    {
      q: "Do men have to register with iPLEDGE?",
      a: "Yes. Every patient who gets isotretinoin in the United States must be enrolled. Patients who cannot become pregnant no longer have a 30-day pickup window or a monthly counseling record.",
    },
    {
      q: "Do I need to re-enroll after the 2026 changes?",
      a: "No. The FDA says enrolled patients can keep using their existing accounts.",
    },
  ],
  sources: ["fdaIpledge", "fdaIpledgeQa", "fdaIpledgeApproval", "aadIpledge", "aadSkin", "label", "medline"],
};

export default guide;
