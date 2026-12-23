import type { Guide } from "./types";

const guide: Guide = {
  slug: "missed-accutane-dose",
  category: "Dosing",
  published: "2026-12-23",
  updated: "2026-12-24",
  title: "Missed a Dose of Accutane? What to Do",
  h1: "Missed a dose of Accutane? What to do",
  description:
    "What to do if you forget a dose of isotretinoin (Accutane): the official advice, why you should never double up, and how to stop missing doses.",
  summary: "The official advice, and why you should never double up.",
  lede: "One missed capsule will not undo your course. The one thing every source agrees on is that you should not take two doses to make up for it.",
  sections: [
    {
      h: "What official sources say",
      ul: [
        "NHS: take the dose when you remember, unless it is nearly time for the next one. In that case skip it and carry on as usual.",
        "MedlinePlus (US): skip the missed dose and continue your regular schedule.",
        "Both: never take a double dose to make up for a missed one.",
      ],
      p: [
        "If the two differ for your situation, follow the leaflet in your own pack or ask your pharmacist.",
      ],
    },
    {
      h: "Does it affect the result?",
      p: [
        "A missed dose is not added to your [cumulative total](/guides/accutane-cumulative-dose-calculator), so it pushes the end of the course back slightly. A few scattered misses matter little. Regularly missing doses is worth telling your dermatologist about, because courses that end on a low total are linked with more relapse.",
      ],
    },
    {
      h: "Making misses rare",
      ul: [
        "Take it at the same time every day, with food.",
        "Set a reminder that matches your actual schedule, including [every-other-day plans](/guides/low-dose-accutane).",
        "Check in when you take it, so tomorrow you are not guessing whether you did.",
      ],
      p: [
        "IsoLog reminds you only on your dose days and records each check-in with one tap.",
      ],
    },
  ],
  faqs: [
    {
      q: "Should I take two Accutane pills if I missed one?",
      a: "No. Both the NHS and MedlinePlus say not to take a double dose to make up for a missed one.",
    },
    {
      q: "Will missing one dose of Accutane ruin my progress?",
      a: "No. It only delays your cumulative total by one dose. Tell your dermatologist if you miss doses often.",
    },
    {
      q: "Does it matter what time I take isotretinoin?",
      a: "The NHS advises taking it at the same times each day and with food.",
    },
  ],
  sources: ["nhs", "medline"],
};

export default guide;
