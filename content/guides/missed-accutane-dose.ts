import type { Guide } from "./types";

const guide: Guide = {
  slug: "missed-accutane-dose",
  category: "Dosing",
  published: "2026-12-23",
  updated: "2026-12-29",
  title: "Missed a Dose of Accutane? What to Do",
  h1: "Missed a dose of Accutane? What to do",
  description:
    "What to do if you forget a dose of isotretinoin (Accutane): the official advice, why you should never double up, and how to stop missing doses.",
  summary: "The official advice, and why you should never double up.",
  cover: {
    photo: "missed-cover",
    alt: "A capsule on a small dish beside a glass of water on a bedside table at night",
    text: "Missed a dose?\nDo not take two",
  },
  takeaways: [
    "One missed capsule will not undo your course.",
    "US advice is to skip it. The NHS says you can take it late, unless the next dose is close.",
    "Never take two doses to catch up. Every source agrees on that.",
  ],
  intro: [
    "It is 11 pm, you are in bed, and you cannot remember whether you took it. Or you know you did not. **One missed dose changes very little.** The one thing to avoid is taking two to make up for it. Here is what to do tonight, and what to do if you have missed several.",
  ],
  sections: [
    {
      h: "What to do right now",
      body: [
        {
          photo: "missed-two",
          alt: "Two amber capsules side by side on dark slate, one of them in shadow",
        },
        "The advice depends slightly on where you live. Follow the leaflet in your own pack if it says something different.",
        {
          table: {
            caption: "Official advice on a missed dose of isotretinoin",
            head: ["Source", "If you forget a dose"],
            rows: [
              ["US label and MedlinePlus", "Skip it. Take the next one at the usual time."],
              ["NHS (UK)", "Take it when you remember. If the next dose is nearly due, skip it."],
              ["All of them", "Do not take two doses to make up for it."],
            ],
          },
        },
        "**Not sure whether you took it?** The safer assumption is that you did, so carry on tomorrow. If you were wrong, you have missed one dose. If you take another and were wrong, you have doubled it.",
        "**Already took more than you were prescribed?** Call for advice: Poison Control on 1-800-222-1222 in the US, or NHS 111 in the UK.",
      ],
    },
    {
      h: "What one missed dose does to your course",
      body: [
        "A course works as a running total, so a gap does not reset it. A missed dose is simply not added to your [cumulative dose](/guides/accutane-cumulative-dose-calculator), so the finish moves back **by about one dose**. If you take 40 mg a day and miss three days in a month, you are 120 mg behind, or three days.",
        "Missing often is different. A [US study of 19,907 people](src:relapseStudy) linked a **lower total** with acne coming back more often. If you miss one dose in every four, a six-month course is really four and a half months of medicine.",
      ],
    },
    {
      h: "If you have missed several days",
      body: [
        {
          ul: [
            "**Go back to your usual dose**, not a bigger one. Nothing needs to be made up.",
            "**Call your prescriber if you have been off it for a week or more**, or if you stopped because of a side effect. They may want to change the plan before you restart.",
            "**Say so at your next visit**, even if you feel awkward. If they do not know, a slow result can look like the dose is too low.",
            "**Keep using contraception** if you can become pregnant. The pregnancy rules cover gaps in treatment and the month after your last dose.",
          ],
        },
        "If you ran out because of a pharmacy or [iPLEDGE](/guides/ipledge-program) delay, call the prescriber's office the same day. Do not borrow capsules from someone else.",
      ],
    },
    {
      h: "Why people miss, and what fixes it",
      body: [
        {
          photo: "missed-routine",
          alt: "Breakfast with toast, eggs, butter and milk, and one capsule in a small dish",
          caption: "A meal with some fat in it is both a reminder and the right way to take the capsule.",
        },
        "The easiest fix is to tie the capsule to **a meal you never skip**. You need the food anyway: the [British Association of Dermatologists](src:bad) says isotretinoin works best with a main meal, or with a drink that contains some fat such as milk.",
        {
          ul: [
            "Keep it where you eat. [MedlinePlus](src:medline) says to store it away from heat and moisture, so not in the bathroom.",
            "If your plan is [every other day](/guides/low-dose-accutane), set a reminder that knows that. A daily alarm you ignore half the time soon gets ignored all the time.",
            "Mark it the moment you take it. Then you never have to wonder at 11 pm.",
          ],
        },
      ],
    },
  ],
  next: "accutane-cumulative-dose-calculator",
  app: {
    h: "Never wonder whether you took it",
    text: "IsoLog reminds you **only on your dose days**, whether that is daily, every other day or once a week. One tap records the dose, and a missed day stays visible so you can mention it at your next visit.",
    screen: "home",
  },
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
      q: "What if I missed a week of Accutane?",
      a: "Do not take extra to catch up. Call your prescriber before you restart, especially if a side effect was the reason. If you can become pregnant, keep using contraception through the gap.",
    },
    {
      q: "Does it matter what time I take isotretinoin?",
      a: "The NHS advises taking it at the same times each day and with food.",
    },
  ],
  sources: ["nhs", "medline", "label", "relapseStudy", "bad"],
};

export default guide;
