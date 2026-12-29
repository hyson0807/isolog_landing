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
    "Dryness comes in weeks. Clearer skin usually takes 2 to 4 months, and longer with severe acne.",
    "Most courses run about 4 to 8 months, and a lower dose takes longer.",
    "Skin can keep improving for up to about 8 weeks after the last capsule.",
  ],
  intro: [
    "Three weeks in, your lips are cracked and your skin looks the same, or worse. Many people wonder at this point whether it is working at all. It is too early to tell, because **side effects arrive before results** on isotretinoin.",
  ],
  sections: [
    {
      h: "What to expect, month by month",
      body: [
        {
          photo: "work-months",
          alt: "A hand straightening four small prints of the same tree in different seasons",
        },
        {
          table: {
            caption: "A typical order of events. The studies used different doses, so read the figures as a rough guide.",
            head: ["When", "What people notice", "What studies found"],
            rows: [
              [
                "Weeks 1 to 4",
                "Dry lips and less shine. A flare in some people.",
                "Oil output was down 75% at week 4 in a 1980 trial.",
              ],
              [
                "Months 2 to 3",
                "New spots come less often. Old marks are still there.",
                "On a low dose, mild and moderate acne cleared in about 11 to 12 weeks on average.",
              ],
              [
                "Month 4",
                "A clear difference for most people.",
                "Very severe acne had improved by 80% after 4 months. Severe acne on a low dose cleared in about 16 weeks.",
              ],
              ["Months 4 to 8", "Most courses end.", "5 to 8 months is usual in the US."],
              [
                "After the last dose",
                "Skin can go on clearing.",
                "For up to 8 weeks, according to the UK label.",
              ],
            ],
          },
        },
        "If your acne gets worse at the start, that is a [flare](/guides/accutane-purge). It does [not mean the medicine is failing](src:medline). (The figures in the table come from a [1980 trial](src:oilStudy), a [2024 study of low doses](src:lowDoseCohort) and the [UK label](src:ukLabel).)",
        "Your skin may also be doing better than it looks. **Flat red or brown marks are not active acne.** They are what a healed spot leaves behind, and [they take weeks longer to fade](src:marks). When you judge your progress, count only what is raised or sore.",
      ],
    },
    {
      h: "When should you worry that it is not working?",
      body: [
        "Give it about two months. Then compare your skin with **the day you started**, not with last week. If you see no overall improvement, raise it at your next visit rather than waiting for the end of the course.",
        "Your dermatologist will want to know:",
        {
          ul: [
            "Whether you take it with a meal, every time.",
            "How many doses you missed in the last month.",
            "Whether new spots are still coming, or you are seeing old marks.",
            "If you have periods, whether they are irregular.",
          ],
        },
        "Do not raise your own dose to speed it up.",
      ],
    },
    {
      h: "What slows it down",
      body: [
        {
          photo: "work-stairs",
          alt: "Legs climbing a long stone stairway in a park in the morning",
        },
        {
          ul: [
            "**A lower dose.** Half the dose takes about twice as long to reach the same total. That can be a fair trade, as the [low-dose guide](/guides/low-dose-accutane) explains.",
            "**Taking it without food.** On an empty stomach your body [may absorb only half](src:dermnet). A few versions, such as Absorica, can be taken without food.",
            "**Missed doses**, and pauses your prescriber asks for.",
            "**The type of acne.** Large whiteheads and deep lumps respond more slowly. So does acne in people who smoke or have polycystic ovary syndrome.",
          ],
        },
        "Food is the one you can fix today. Take the capsule **with a proper meal** that has some fat in it, such as eggs, cheese, yogurt or anything cooked in oil. A piece of fruit or black coffee is not enough.",
      ],
    },
    {
      h: "How long is a course?",
      body: [
        "Usually **somewhere between 4 and 8 months**. Official figures differ, mostly because doctors dose it differently.",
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
        "Your dermatologist may be working toward a [total dose](/guides/accutane-cumulative-dose-calculator), or toward clear skin, or both. In the UK, for example, doctors aim for a total but can [stop sooner](src:nice) once there have been **no new spots for 4 to 8 weeks**. Ask which one yours is using, so you know what you are counting down to.",
      ],
    },
    {
      h: "Will the acne come back?",
      body: [
        "For most people, no. In a [US study of nearly 20,000 people](src:relapseStudy), acne came back in **fewer than 1 in 4**, and about 1 in 12 took isotretinoin again. It returned more often in women, and in people who had taken a lower total dose.",
        "[An occasional spot is normal](src:bathAfter) and does not mean it is all coming back. A steady return, deep lumps or new scars are worth an early appointment.",
        "If it does return, a second course is possible. You would [wait at least 8 weeks](src:aadFaq) first, because skin often goes on clearing after the last capsule.",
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
      q: "When does Accutane start working?",
      a: "Oil drops within about four weeks. Clearer skin usually takes 2 to 4 months, and severe acne takes longer. Acne may get worse at the very beginning.",
    },
    {
      q: "Why am I still breaking out on Accutane after 2 months?",
      a: "New spots at two months are common and do not mean it has failed. Compare with the day you started. If there is no overall improvement, tell your dermatologist, and mention missed doses and whether you take it with food.",
    },
    {
      q: "Does a lower dose take longer?",
      a: "Yes. The AAD notes that a lower dose may make treatment last longer.",
    },
  ],
  sources: ["medline", "aadFaq", "aad", "dermnet", "nhs", "label", "ukLabel", "bad", "nice", "oilStudy", "lowDoseCohort", "relapseStudy", "bathAfter", "marks"],
};

export default guide;
