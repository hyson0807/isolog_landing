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
    "Someone online takes 10 mg a day and barely gets dry lips. You are on 40 mg and your face is peeling. It is fair to ask why. **Low-dose isotretinoin** is a real option that many dermatologists use, and it is a trade: milder side effects for a longer course.",
  ],
  sections: [
    {
      h: "How much is a low dose?",
      body: [
        {
          photo: "low-days",
          alt: "Seven small dishes in a row, every other one holding a single capsule",
          caption: "On some low-dose plans, most of the change is in how often you take it.",
        },
        "Doses are usually set by body weight, in milligrams per kilogram (mg/kg). A standard dose is 0.5 to 1 mg/kg a day, and [low dose](src:consensus) is **0.1 to 0.5 mg/kg a day**. Find your weight to see what that means for you.",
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
        "Some dermatologists skip the math and give [the same small dose, such as 10 mg a day](src:dermnet), whatever you weigh. Others space the capsules out, sometimes to **once or twice a week**.",
      ],
    },
    {
      h: "Does it work?",
      body: [
        "For moderate acne, yes, as far as small studies can show. The main ones come from [Malaysia](src:tenMgStudy), [Korea](src:threeRegimens) and [China](src:lowDoseCohort), along with an older [trial in severe acne](src:doseResponse).",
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
        "The last two rows look like they disagree, but they tell you something useful. The people in China kept going until they had taken **a full total**, and few relapsed. In the 1984 study the dose was tiny and many did. So a small daily dose is not the problem in itself. Stopping before you have taken enough seems to be.",
      ],
    },
    {
      h: "What you gain: milder side effects",
      body: [
        "Side effects follow the dose closely. At 1 mg/kg a day nearly everyone has some, while at 0.1 mg/kg **most people have none**. That covers the everyday ones, such as [dry lips](/guides/accutane-dry-lips) and [skin that makes too little oil](/guides/isotretinoin-for-oily-skin).",
        "It does not cover the most serious one. A small dose can still cause birth defects, so the rules on **pregnancy** are the same at any dose. So are the other [things to avoid](/guides/what-to-avoid-on-accutane).",
      ],
    },
    {
      h: "What you give up: time and some certainty",
      body: [
        {
          photo: "low-path",
          alt: "A narrow footpath winding up a long green hill",
        },
        "**Time.** To reach the same [cumulative dose](/guides/accutane-cumulative-dose-calculator), half the daily dose takes twice as long. That also means more months of blood tests, sun care and, for people who can become pregnant, pregnancy tests and contraception.",
        "**Strength for severe acne.** Experts still prefer a standard dose when acne is severe.",
        "**Certainty, if you stay on it for years.** Some dermatologists do prescribe a low dose for years, but long-term use [has not been studied and is not recommended](src:label) by the US label, even at low doses. If that is your plan, you need someone who keeps checking [whether you still need it](/guides/accutane-long-term-side-effects).",
      ],
    },
    {
      h: "Every other day, or less often?",
      body: [
        "**Every other day** has some support. In [one trial](src:alternateDay), 20 mg on alternate days worked well for moderate acne, though every day was better for severe acne.",
        "Beyond that, the evidence runs out. One week on and three weeks off did worse than either daily plan in the Korean study, and we found **no trials of a capsule every third or fourth day**. Some dermatologists do prescribe widely spaced doses. If yours does, ask what the plan is for: to clear your acne, or to keep clear skin clear.",
      ],
    },
    {
      h: "How to ask for it",
      body: [
        "Do not cut your own dose and report it later. Tell your dermatologist **what bothers you most** and how many days a week, since that is what they can adjust. Then ask:",
        {
          ul: [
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
