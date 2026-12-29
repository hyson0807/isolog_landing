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
    "Low dose usually means about 0.1 to 0.5 mg per kilogram a day. For someone who weighs 60 kg (132 lb), that is 6 to 30 mg.",
    "For moderate acne, studies found results close to a standard dose, with milder side effects and a longer course.",
    "The main risk is stopping at a low total. That is when acne comes back more often.",
  ],
  intro: [
    "Someone online takes 10 mg a day and barely gets dry lips. You are on 40 mg and your face is peeling. It is fair to ask why. **Low-dose isotretinoin** is a real option that many dermatologists use. This page covers what you gain, what you give up, and what to ask before you bring it up.",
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
        "Doses are set by body weight, in milligrams per kilogram (mg/kg). A standard dose is roughly 0.5 to 1 mg/kg a day. An [expert consensus](src:consensus) puts low dose at **0.1 to 0.5 mg/kg a day**.",
        {
          table: {
            caption: "What that means in milligrams a day",
            head: ["Body weight", "Low dose", "Standard dose"],
            rows: [
              ["50 kg (110 lb)", "5 to 25 mg", "25 to 50 mg"],
              ["60 kg (132 lb)", "6 to 30 mg", "30 to 60 mg"],
              ["70 kg (154 lb)", "7 to 35 mg", "35 to 70 mg"],
              ["80 kg (176 lb)", "8 to 40 mg", "40 to 80 mg"],
            ],
          },
        },
        "Some plans go by the calendar instead. [DermNet](src:dermnet) notes that some patients need only a small dose **once or twice a week**, and that the general trend has been toward lower doses such as 10 mg a day, whatever the person weighs.",
      ],
    },
    {
      h: "Does it work?",
      body: [
        "For moderate acne, the studies are encouraging. Most are small, and they measure different things, so compare them loosely.",
        {
          table: {
            caption: "What low-dose studies found",
            head: ["Study", "Dose", "Result"],
            rows: [
              [
                "150 people, Malaysia, 2017",
                "10 mg a day for everyone",
                "All cleared, after 24 weeks on average. There was no comparison group.",
              ],
              [
                "60 people, Korea, 2011",
                "0.25 to 0.4 mg/kg a day",
                "Similar results to a standard dose, and the most satisfied patients.",
              ],
              [
                "388 people, China, 2024",
                "0.2 to 0.4 mg/kg a day, up to a total of 120 mg/kg",
                "90% cleared. The course took 13.5 months on average. About 11% relapsed within a year.",
              ],
              [
                "About 50 people with severe acne, 1984",
                "0.1 mg/kg a day",
                "It cleared acne as well as higher doses, but 42% needed treatment again.",
              ],
            ],
          },
        },
        "Links: [Malaysia](src:tenMgStudy), [Korea](src:threeRegimens), [China](src:lowDoseCohort), [1984 study](src:doseResponse).",
        "Read the last two rows together. In China people took a small dose for a long time and reached a full total, and few relapsed. In the 1984 study the daily dose was tiny and many relapsed. **A low daily dose and a low total are different things**, and the total seems to matter more for whether acne comes back.",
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
        },
        "**Time.** To reach the same [cumulative dose](/guides/accutane-cumulative-dose-calculator), half the daily dose takes twice as long. That also means more months of blood tests, sun care and, for people who can become pregnant, pregnancy tests and contraception.",
        "**Strength for severe acne.** The same expert consensus preferred standard dosing for severe acne and accepted low dose for moderate or persistent acne.",
        "**Certainty, if you stay on it for years.** DermNet says isotretinoin may be prescribed for years, usually at a low dose. The [US label](src:label) says long-term use, even in low doses, has not been studied and is not recommended. A long plan needs a dermatologist who keeps checking whether you still need it. More on that in [long-term side effects](/guides/accutane-long-term-side-effects).",
      ],
    },
    {
      h: "What about every other day, or less?",
      body: [
        "This is where the evidence gets thin. In a [trial of two schedules](src:alternateDay), 20 mg **every other day** worked well for moderate acne, while 20 mg every day was the better choice for severe acne.",
        "Taking it for one week in every four did worse. In the Korean study above it was **less effective than either daily plan**. We found no trials of one capsule every third or fourth day. Some dermatologists do prescribe widely spaced doses, so if that is your plan, ask what it is meant to do: clear your acne, or keep clear skin clear.",
      ],
    },
    {
      h: "How to bring it up",
      body: [
        "Do not cut your own dose and report it later. Ask first, and be specific about **what bothers you**, because that is what your dermatologist can adjust.",
        {
          ul: [
            "Which side effect is making this hard, and how many days a week?",
            "Is my type of acne one where a lower dose works well?",
            "How much longer would the course be, and would we still aim for a total?",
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
      a: "For moderate acne, small studies found results close to a standard dose, with fewer side effects. It takes longer, and stopping at a low total dose is linked with more relapse.",
    },
    {
      q: "What is considered a low dose of isotretinoin?",
      a: "Expert guidance describes low dose as around 0.1 to 0.5 mg per kilogram per day, compared with 0.5 to 1 mg/kg per day for conventional dosing.",
    },
    {
      q: "Is 10 mg of Accutane a day enough?",
      a: "It was in one study of 150 people in Malaysia, where everyone cleared after 24 weeks on average, but there was no comparison group. Whether it is enough for you depends on your weight and how severe your acne is, so ask your dermatologist.",
    },
    {
      q: "Can I lower my own Accutane dose?",
      a: "No. Dose changes should be made by your prescriber, who can weigh your response, side effects and blood results.",
    },
  ],
  sources: ["consensus", "tenMgStudy", "threeRegimens", "lowDoseCohort", "doseResponse", "alternateDay", "dermnet", "label"],
};

export default guide;
