import type { Guide } from "./types";

const guide: Guide = {
  slug: "low-dose-accutane",
  category: "Dosing",
  published: "2026-12-23",
  updated: "2026-12-29",
  title: "Low-Dose Accutane: How It Works",
  h1: "Low-dose Accutane: how it works and how to track it",
  description:
    "Low-dose isotretinoin (Accutane) means fewer milligrams over a longer time. What the evidence says about results and relapse, and how to track it.",
  summary: "Smaller doses over a longer time, and what the evidence says.",
  lede: "Low-dose isotretinoin means taking less each day, or taking it less often, for longer. People choose it with their dermatologist to make side effects easier to live with. The trade-off is time.",
  sections: [
    {
      h: "What counts as low dose",
      p: [
        "Conventional dosing is described in expert guidance as roughly 0.5 to 1 mg per kilogram of body weight per day. Low-dose regimens sit below that, at around 0.1 to 0.5 mg/kg per day, sometimes taken every other day or a few times a week.",
      ],
    },
    {
      h: "What the evidence says",
      ul: [
        "Side effects such as [dryness](/guides/accutane-dry-lips) are generally milder at lower doses. For what is known about staying on it for years, see [long-term use](/guides/accutane-long-term-side-effects).",
        "Expert consensus recommends conventional dosing for severe nodular acne, and allows that low dose can be considered for milder, papulopustular acne.",
        "Reviews link low [cumulative totals](/guides/accutane-cumulative-dose-calculator) with a higher chance of relapse, so a low daily dose usually means a longer course to reach a meaningful total.",
      ],
      p: [
        "In other words, low dose is a decision about how to get there, and it is one for you and your dermatologist to make together.",
      ],
    },
    {
      h: "Why tracking matters more on low dose",
      p: [
        "An every-other-day or twice-a-week schedule is much easier to lose track of than a daily one, and the course runs for longer. Two things help: reminders that only fire on dose days, and a running total so you can see how far you have come.",
        "IsoLog supports daily, every-other-day, every-third-day and weekly schedules, with doses from 5 mg upward, and keeps the cumulative total whatever the schedule.",
      ],
    },
    {
      h: "From someone who has done it",
      p: [
        "IsoLog's maker has taken low-dose isotretinoin for years, adjusting the schedule with a dermatologist along the way.",
      ],
      link: {
        href: "/accutane-tracker#personal-note",
        label: "Read the personal account",
      },
    },
  ],
  faqs: [
    {
      q: "Does low-dose Accutane work?",
      a: "It can, particularly for milder acne, with fewer side effects. Reviews link low cumulative totals with more relapse, so courses tend to run longer.",
    },
    {
      q: "What is considered a low dose of isotretinoin?",
      a: "Expert guidance describes low dose as around 0.1 to 0.5 mg per kilogram per day, compared with 0.5 to 1 mg/kg per day for conventional dosing.",
    },
    {
      q: "Can I lower my own Accutane dose?",
      a: "No. Dose changes should be made by your prescriber, who can weigh your response, side effects and blood results.",
    },
  ],
  sources: ["consensus", "review", "aadFaq"],
};

export default guide;
