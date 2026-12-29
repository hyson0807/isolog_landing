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
  cover: {
    photo: "low-cover",
    alt: "One small amber capsule on a large empty plate",
    text: "Low dose:\nless per day, for longer",
  },
  takeaways: [
    "Low dose usually means about 0.1 to 0.5 mg per kilogram a day, or a capsule only on some days.",
    "Side effects are milder. In studies, more people needed treatment again afterward.",
    "The US label says long-term use, even at low doses, has not been studied and is not recommended.",
  ],
  intro: [
    "Someone online takes 10 mg every other day and barely gets dry lips. You are on 40 mg a day and your face is peeling. It is fair to ask why. **Low-dose isotretinoin** is a real option that many dermatologists use, and it comes with a trade that is worth understanding before you ask for it.",
  ],
  sections: [
    {
      h: "What counts as a low dose",
      body: [
        {
          photo: "low-days",
          alt: "Seven small dishes in a row, every other one holding a single capsule",
          caption: "On some low-dose plans, most of the change is in how often you take it.",
        },
        "Conventional dosing is roughly 0.5 to 1 mg per kilogram of body weight a day. An [expert consensus](src:consensus) puts low dose at **0.1 to 0.5 mg/kg a day**. For someone who weighs 60 kg, that is 6 to 30 mg a day, compared with 30 to 60 mg.",
        "Some plans go by the calendar instead. [DermNet](src:dermnet) notes that some patients need only a small dose **once or twice a week**, and that the general trend has been toward lower doses such as 10 mg a day, whatever the person weighs.",
      ],
    },
    {
      h: "What you gain",
      body: [
        "Mostly comfort. Side effects follow the dose closely. According to DermNet, nearly everyone has some at 1 mg/kg a day, while at 0.1 mg/kg **most people have none**. That covers the everyday ones, such as [dry lips](/guides/accutane-dry-lips) and [skin that makes too little oil](/guides/isotretinoin-for-oily-skin).",
        "It does not cover everything. The rules on **pregnancy** are exactly the same at any dose, and so are the other [things to avoid](/guides/what-to-avoid-on-accutane). A small capsule is still isotretinoin.",
      ],
    },
    {
      h: "What you give up",
      body: [
        {
          photo: "low-path",
          alt: "A narrow footpath winding up a long green hill",
          caption: "The same hill, a gentler path, and a longer walk.",
        },
        "The [US label](src:label) describes studies that compared 0.1, 0.5 and 1 mg/kg a day. All three cleared acne at first, but **more people needed treatment again** after the lower doses.",
        "Time is the other cost. To reach the same [cumulative dose](/guides/accutane-cumulative-dose-calculator), half the daily dose takes twice as long. Experts in the 2024 consensus preferred conventional dosing for severe nodular acne, and accepted low dose for **moderate or stubborn mild acne**.",
        "Staying on it for years is a separate question. DermNet says isotretinoin may be prescribed for years, usually at a low dose. The US label says long-term use, even in low doses, **has not been studied and is not recommended**. Both are true at once, which is why a long plan needs a dermatologist who keeps checking it. More on that in [long-term side effects](/guides/accutane-long-term-side-effects).",
      ],
    },
    {
      h: "How to bring it up",
      body: [
        "Do not cut your own dose and report it later. Ask first, with specifics, because **what bothers you** is what your dermatologist can adjust.",
        {
          ul: [
            "Which side effect is making this hard, and how many days a week?",
            "Is my type of acne one where a lower dose works well?",
            "How much longer would the course be?",
            "What would we do if it came back?",
          ],
        },
        "IsoLog's maker has been on low-dose isotretinoin for years with a dermatologist, and wrote [a personal account](/accutane-tracker#personal-note) of it. It is one person's story and not a plan to copy.",
      ],
    },
  ],
  next: "accutane-long-term-side-effects",
  app: {
    h: "Odd schedules are the hard ones to remember",
    text: "Nobody forgets what day it is on a daily plan. Every third day is another matter. IsoLog handles **daily, every-other-day, every-third-day and weekly** schedules with doses from 5 mg, reminds you only when one is due, and keeps the total either way.",
    screen: "calendar",
  },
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
  sources: ["consensus", "review", "aadFaq", "dermnet", "label"],
};

export default guide;
