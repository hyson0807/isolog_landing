import type { Guide } from "./types";

const guide: Guide = {
  slug: "accutane-cumulative-dose-calculator",
  category: "Dosing",
  published: "2026-12-23",
  updated: "2026-12-29",
  title: "Accutane Calculator: Cumulative Dose & Timeline",
  h1: "Accutane dose calculator",
  // Search Console (Sep to Dec 2026) showed this whole family of queries
  // landing on page 6 or 7: accutane calculator, dose / dosage / dosing
  // calculator, isotretinoin (cumulative) dose calculator.
  description:
    "Free isotretinoin (Accutane) dosage calculator. Add your weight, dose and start date to see your mg/kg so far and when you reach 120 to 150 mg/kg.",
  summary:
    "Enter your weight, dose and start date to see when you reach the usual range.",
  lede: "Your cumulative dose is every milligram of isotretinoin you have taken over the whole course, added up. Dermatologists often plan a course around a total per kilogram of body weight. This calculator adds up your doses and shows when you would reach that range.",
  tool: "cumulative-dose",
  sections: [
    {
      h: "How the target is worked out",
      p: [
        "The conventional benchmark for a course of isotretinoin is a cumulative dose of 120 to 150 mg for every kilogram of body weight. Someone who weighs 60 kg would be looking at 7,200 to 9,000 mg in total.",
        "It is a planning figure and not a rule. Published reviews note that relapse is more common when the total stays low, but prescribers adjust the target to the person: how the acne responds, how the side effects are tolerated, and whether a lower daily dose over a longer time suits better. That last option is covered in the [low-dose guide](/guides/low-dose-accutane).",
      ],
    },
    {
      h: "Cumulative dose by body weight",
      table: {
        caption:
          "Total course dose in mg at the 120 and 150 mg/kg benchmarks, and days to reach it at 40 mg a day",
        head: ["Body weight", "120 mg/kg", "150 mg/kg", "Days at 40 mg"],
        rows: [
          ["45 kg (99 lb)", "5,400", "6,750", "135 to 169"],
          ["50 kg (110 lb)", "6,000", "7,500", "150 to 188"],
          ["55 kg (121 lb)", "6,600", "8,250", "165 to 207"],
          ["60 kg (132 lb)", "7,200", "9,000", "180 to 225"],
          ["65 kg (143 lb)", "7,800", "9,750", "195 to 244"],
          ["70 kg (154 lb)", "8,400", "10,500", "210 to 263"],
          ["75 kg (165 lb)", "9,000", "11,250", "225 to 282"],
          ["80 kg (176 lb)", "9,600", "12,000", "240 to 300"],
          ["85 kg (187 lb)", "10,200", "12,750", "255 to 319"],
          ["90 kg (198 lb)", "10,800", "13,500", "270 to 338"],
          ["95 kg (209 lb)", "11,400", "14,250", "285 to 357"],
          ["100 kg (220 lb)", "12,000", "15,000", "300 to 375"],
        ],
      },
    },
    {
      h: "How long that takes",
      p: [
        "Divide what is left by what you take per day. At 40 mg a day, 7,200 mg takes 180 days, about six months. At 20 mg a day the same total takes twice as long. Rest days, dose changes and [missed doses](/guides/missed-accutane-dose) all move the finish date, which is why a running total is more useful than [counting weeks](/guides/how-long-does-accutane-take-to-work).",
      ],
    },
    {
      h: "Keeping the running total",
      p: [
        "The total only means something if every dose is counted, including the days you took a different amount. IsoLog adds each check-in to your treatment total automatically and shows progress toward the goal you set. The [Accutane tracker guide](/accutane-tracker) covers what else to record.",
      ],
    },
  ],
  faqs: [
    {
      q: "How long will I be on Accutane?",
      a: "It depends on your weight, dose and schedule. At 40 mg a day, a 60 kg person reaches the common 120 to 150 mg/kg benchmark in 180 to 225 days, about 6 to 7 months. Your dermatologist decides when your course ends.",
    },
    {
      q: "How do I calculate my Accutane cumulative dose?",
      a: "Multiply your weight in kilograms by the target in mg/kg. At the common 120 to 150 mg/kg benchmark, a 70 kg person gets 8,400 to 10,500 mg. To see how far along you are, add up every dose you have taken.",
    },
    {
      q: "What cumulative dose of Accutane do I need?",
      a: "A common benchmark is 120 to 150 mg per kilogram of body weight across the whole course, but the right target is set by your dermatologist based on your response and side effects.",
    },
    {
      q: "Does a missed dose change my cumulative dose?",
      a: "Yes. A missed dose is simply not added to the total, so the course takes a little longer to reach the same number. Do not take a double dose to catch up.",
    },
    {
      q: "Is a higher cumulative dose always better?",
      a: "No. Reviews link very low totals with more relapse, but the target is individual. Do not raise your own dose to reach a number faster.",
    },
  ],
  sources: ["review", "aadFaq", "medline"],
};

export default guide;
