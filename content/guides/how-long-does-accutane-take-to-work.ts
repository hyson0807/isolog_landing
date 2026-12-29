import type { Guide } from "./types";

const guide: Guide = {
  slug: "how-long-does-accutane-take-to-work",
  category: "Dosing",
  published: "2026-12-23",
  updated: "2026-12-29",
  title: "How Long Does Accutane Take to Work?",
  h1: "How long does Accutane take to work?",
  description:
    "How long an isotretinoin (Accutane) course lasts, when results usually show, and why a lower dose means a longer course.",
  summary: "Course length, when results show, and what changes the timeline.",
  cover: {
    photo: "work-cover",
    alt: "A small seedling in a terracotta pot on a windowsill in morning light",
    text: "Think in months,\nnot weeks",
  },
  takeaways: [
    "Dryness shows up in weeks. Clearer skin usually takes longer.",
    "Most courses run about 4 to 8 months, and a lower dose takes longer.",
    "Skin often keeps improving after the last capsule, so the end of the course is not the final result.",
  ],
  intro: [
    "Three weeks in, your lips are cracked and your skin looks the same, or worse. This is the point where many people wonder whether it is working at all. **Side effects arrive before results** on isotretinoin, and knowing the usual order makes the wait easier to judge.",
  ],
  sections: [
    {
      h: "What usually happens, and when",
      body: [
        {
          photo: "work-months",
          alt: "A hand straightening four small prints of the same tree in different seasons",
        },
        {
          table: {
            caption: "A typical order of events. Yours may differ.",
            head: ["When", "What people notice"],
            rows: [
              ["First weeks", "Dry lips and skin"],
              ["First 1 to 2 months", "A flare in some people, not most"],
              ["After several weeks or more", "Benefit starts to build"],
              ["Months 4 to 8", "Most courses end in this window"],
              ["After the last dose", "Skin can keep clearing"],
            ],
          },
        },
        "[MedlinePlus](src:medline) says it may take **several weeks or longer** to feel the full benefit. If your acne gets worse at the start, that does not mean the medicine has failed. It is a [flare](/guides/accutane-purge), and in one study about a third of people had one.",
      ],
    },
    {
      h: "How long is a course?",
      body: [
        "Ask four trusted sources and you get four answers. They are not contradicting each other so much as describing **different ways of dosing**.",
        {
          table: {
            caption: "Usual length of one course",
            head: ["Source", "Length"],
            rows: [
              ["NHS (UK)", "Around 3 months, sometimes less or more"],
              ["US label", "15 to 20 weeks"],
              ["British Association of Dermatologists", "About 6 months, longer on low doses"],
              ["American Academy of Dermatology", "5 to 8 months"],
            ],
          },
        },
        "What ends a course also varies. Some dermatologists stop at a [cumulative dose](/guides/accutane-cumulative-dose-calculator). Others keep going until your skin has been **clear for a few weeks**. Ask which one yours is using, because it tells you what to watch.",
      ],
    },
    {
      h: "What makes it slower",
      body: [
        {
          photo: "work-stairs",
          alt: "Legs climbing a long stone stairway in a park in the morning",
        },
        {
          ul: [
            "**A lower dose.** Half the dose takes about twice as long to reach the same total. That can be a fair trade, as the [low-dose guide](/guides/low-dose-accutane) explains.",
            "**Taking it without food.** DermNet says absorption may be halved on an empty stomach.",
            "**Missed doses**, and pauses your prescriber asks for.",
            "**The type of acne.** [DermNet](src:dermnet) lists large whiteheads, deep nodules, smoking and polycystic ovary syndrome among the things linked with a slower response.",
          ],
        },
        "Food is the one on this list you can fix tonight. Take the capsule **with a proper meal**, ideally one that has some fat in it.",
      ],
    },
    {
      h: "What if it comes back?",
      body: [
        "DermNet puts it this way: **at least half** of patients have a long-lasting response after one adequate course. For others, acne returns months or years later. A second course can help some of them, and the [American Academy of Dermatology](src:aadFaq) says to wait at least 8 weeks between courses.",
        "That gap is there for a reason. Skin often goes on clearing after treatment ends, so what you see on your last day is **not the final result**.",
      ],
    },
  ],
  next: "accutane-purge",
  app: {
    h: "See progress you cannot feel yet",
    text: "Week to week, nothing seems to change. IsoLog shows your **day of treatment**, your running total and a chart of breakouts in one place, so you can compare this month with the first one and not with yesterday.",
    screen: "dosage",
  },
  faqs: [
    {
      q: "How long is a course of Accutane?",
      a: "Usually several months. MedlinePlus says 4 to 5 months at a time, and the American Academy of Dermatology says about 5 to 8 months, tailored by your dermatologist.",
    },
    {
      q: "When does Accutane start working?",
      a: "It may take several weeks or longer to feel the full benefit, and acne may get worse at the very beginning.",
    },
    {
      q: "Does a lower dose take longer?",
      a: "Yes. The AAD notes that a lower dose may make treatment last longer.",
    },
  ],
  sources: ["medline", "aadFaq", "aad", "dermnet", "nhs", "label", "bad"],
};

export default guide;
