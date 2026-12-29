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
  cover: {
    photo: "calc-cover",
    alt: "A blank paper calendar with pencil ticks on a kitchen table, next to a pencil and a mug of tea",
    text: "How far along\nare you, really?",
  },
  takeaways: [
    "Your cumulative dose is every milligram you have taken over the whole course, added up.",
    "A common benchmark is 120 to 150 mg per kilogram of body weight. At 60 kg that is 7,200 to 9,000 mg.",
    "In a 2026 trial, going up to 150 mg/kg did no better than stopping at 120. Your dermatologist decides which target fits you, if any.",
  ],
  intro: [
    "You ask how much longer you will be on isotretinoin, and the answer comes back in milligrams per kilogram. That number is your **cumulative dose**: everything you have taken since day one, added up and divided by your weight. The calculator above does the math. This page explains what the result means, and what it does not.",
  ],
  tool: "cumulative-dose",
  sections: [
    {
      h: "Where the 120 to 150 number comes from",
      body: [
        {
          photo: "calc-weight",
          alt: "Bare feet stepping onto a flat bathroom scale on a wooden floor",
          caption: "The benchmark is per kilogram, so two people on the same capsule can have very different finish lines.",
        },
        "Older studies followed people for years after treatment and noticed a pattern: acne came back more often in those who had taken less in total. From that came the **120 to 150 mg/kg** target that [a widely cited review](src:review) recommends and many dermatologists still plan around.",
        "The review walks through an example. A 70 kg patient needs 8,400 mg to reach 120 mg/kg. They take 40 mg a day for the first month, which is 1,200 mg. Then they go up to 60 mg a day. The remaining 7,200 mg takes four more months, so the whole course is **about five months**, even though their skin was clear after three.",
      ],
    },
    {
      h: "Cumulative dose by body weight",
      body: [
        "Find your weight, then read across. The last column assumes 40 mg every day with nothing missed, so treat it as the **shortest likely time** at that dose.",
        {
          table: {
            caption:
              "Total course dose in mg at the 120 and 150 mg/kg benchmarks, and days to reach it at 40 mg a day",
            head: ["Body weight", "120 mg/kg", "150 mg/kg", "Days at 40 mg"],
            rows: [
              ["45 kg (99 lb)", "5,400", "6,750", "135 to 169"],
              ["50 kg (110 lb)", "6,000", "7,500", "150 to 188"],
              ["55 kg (121 lb)", "6,600", "8,250", "165 to 207"],
              ["60 kg (132 lb)", "7,200", "9,000", "180 to 225"],
              ["65 kg (143 lb)", "7,800", "9,750", "195 to 244"],
              ["70 kg (154 lb)", "8,400", "10,500", "210 to 263"],
              ["75 kg (165 lb)", "9,000", "11,250", "225 to 282"],
              ["80 kg (176 lb)", "9,600", "12,000", "240 to 300"],
              ["85 kg (187 lb)", "10,200", "12,750", "255 to 319"],
              ["90 kg (198 lb)", "10,800", "13,500", "270 to 338"],
              ["95 kg (209 lb)", "11,400", "14,250", "285 to 357"],
              ["100 kg (220 lb)", "12,000", "15,000", "300 to 375"],
            ],
          },
        },
      ],
    },
    {
      h: "What moves your finish date",
      body: [
        {
          photo: "calc-count",
          alt: "Three glass jars of amber capsules on a shelf, filled to different levels",
        },
        "To work it out by hand, use three steps. Here is someone who weighs 60 kg (132 lb) and has taken 40 mg a day for 60 days:",
        {
          ul: [
            "**Target:** 60 kg x 120 mg/kg = 7,200 mg.",
            "**Taken so far:** 60 days x 40 mg = 2,400 mg, which is 40 mg/kg.",
            "**Still to go:** 4,800 mg. At 40 mg a day, that is 120 more days.",
          ],
        },
        "At 20 mg a day the rest would take **twice as long**. Rest days, dose changes and [missed doses](/guides/missed-accutane-dose) all push the date back, which is why a running total tells you more than [counting weeks](/guides/how-long-does-accutane-take-to-work).",
        "There is one thing the milligrams cannot show. Isotretinoin needs food, ideally with some fat in it. The [US label](src:label) reports that a high-fat meal **more than doubled** the amount absorbed compared with an empty stomach. Two people with the same total on paper may not have absorbed the same amount.",
      ],
    },
    {
      h: "Is 150 better than 120?",
      body: [
        "Probably not. A [2026 trial](src:totalDoseTrial) gave people with moderate to severe acne a total of either 120 or 150 mg/kg. A year after treatment, acne had come back in **27% of the 120 group and 32% of the 150 group**. That gap is small enough to be chance. It was one clinic and a modest number of people, so it is good evidence but not the last word.",
        "Falling well short is a different matter. In a [US study of 19,907 people](src:relapseStudy), acne came back less often in those who had taken **a higher total**. Among people who got past 120 mg/kg, the size of the daily dose made no difference.",
      ],
    },
    {
      h: "Do you have to reach the number?",
      body: [
        "Not necessarily. [DermNet](src:dermnet) calls the evidence for a cumulative target **controversial** and describes a trend toward lower doses that ignore body weight. A panel of 20 experts [could not agree](src:consensus) on it either. [UK guidelines](src:nice) aim for 120 to 150 mg/kg, but tell doctors to consider stopping sooner once there have been **no new spots for 4 to 8 weeks**.",
        "So use your figure to ask better questions. If you are close to 120 mg/kg and still breaking out, or clear long before it, ask your dermatologist **what they are treating to**. Do not raise your own dose to get there faster.",
      ],
    },
  ],
  next: "how-long-does-accutane-take-to-work",
  app: {
    h: "Let the total add itself up",
    text: "The sum only works if every dose is counted, including the days you took a different amount. IsoLog adds each check-in to your **running total** and shows how far you are toward the goal you set. The [Accutane tracker guide](/accutane-tracker) covers what else is worth recording.",
    screen: "dosage",
  },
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
      a: "No. Low totals are linked with more relapse, but a 2026 trial found no benefit from 150 mg/kg over 120 mg/kg. Do not raise your own dose to reach a number faster.",
    },
  ],
  sources: ["review", "totalDoseTrial", "relapseStudy", "nice", "aadFaq", "medline", "label", "dermnet", "consensus"],
};

export default guide;
