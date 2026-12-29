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
    "Three weeks in, your lips are cracked and your skin looks the same, or worse. Many people wonder at this point whether it is working at all. It is too early to tell. On isotretinoin, **side effects arrive before results**. Here is the usual order, with figures from studies, and the point at which slow progress is worth raising.",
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
              ["Months 4 to 8", "Most courses end.", "See the table in the next section."],
              [
                "After the last dose",
                "Skin can go on clearing.",
                "For up to 8 weeks, according to the UK label.",
              ],
            ],
          },
        },
        "The figures come from a [1980 trial](src:oilStudy), a [2024 study of 388 people on low doses](src:lowDoseCohort) and the [UK label](src:ukLabel). If your acne gets worse at the start, that is a [flare](/guides/accutane-purge). MedlinePlus says it does not mean the medicine is failing.",
        "One thing makes progress look slower than it is. **Flat red or brown marks are not active acne.** They are what a healed spot leaves behind, and [spots clear weeks before the marks do](src:marks). Count only what is raised or sore.",
      ],
    },
    {
      h: "How long is a course?",
      body: [
        "Four trusted sources give four answers, mostly because they describe **different ways of dosing**.",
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
        "What ends a course also varies. Some dermatologists stop at a [cumulative dose](/guides/accutane-cumulative-dose-calculator), the total number of milligrams you have taken. Others stop once your skin has been clear for a while. [UK guidelines](src:nice) combine the two: aim for the total, but consider stopping sooner after **4 to 8 weeks with no new spots**. Ask which one yours is using, because it tells you what to watch.",
      ],
    },
    {
      h: "When is slow too slow?",
      body: [
        "Before two months it is hard to judge. After that, compare with **the day you started**, not with last week. If there is no overall improvement by then, raise it at your next visit. You do not need to wait for the end of the course.",
        "Bring the answers to these, because they are what your dermatologist will want to know:",
        {
          ul: [
            "Do you take it with a meal, every time?",
            "How many doses did you miss in the last month?",
            "Are new spots still coming, or are you seeing old marks?",
            "If you have periods, are they irregular? Polycystic ovary syndrome is linked with a slower response.",
          ],
        },
        "Do not raise your own dose to speed it up.",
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
            "**Taking it without food.** DermNet says absorption may be halved on an empty stomach. A few newer versions, such as Absorica, can be taken without food.",
            "**Missed doses**, and pauses your prescriber asks for.",
            "**The type of acne.** [DermNet](src:dermnet) lists large whiteheads, deep nodules, smoking and polycystic ovary syndrome among the things linked with a slower response.",
          ],
        },
        "Food is the one you can fix today. Take the capsule **with a proper meal** that has some fat in it, such as eggs, cheese, yogurt or anything cooked in oil. A piece of fruit or black coffee is not enough.",
      ],
    },
    {
      h: "What if it comes back?",
      body: [
        "Most people do not go back on it. In a [US study of 19,907 people](src:relapseStudy) followed for at least a year after treatment, **about 1 in 4 or 5 had acne return** (22.5%) and 1 in 12 took isotretinoin again (8.2%). It came back more often in women, and in people who had taken a lower total dose.",
        "One or two spots now and then is not a relapse. A hospital leaflet for people who have finished treatment calls [the occasional spot normal](src:bathAfter). A steady return, deep lumps or new scars are worth an early appointment.",
        "A second course helps some people. The [American Academy of Dermatology](src:aadFaq) says to wait at least 8 weeks between courses, because skin often goes on clearing after the first one ends.",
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
      a: "Oil drops within about four weeks. Clearer skin usually takes 2 to 4 months, and severe acne takes longer. Acne may get worse at the very beginning.",
    },
    {
      q: "Why am I still breaking out on Accutane after 2 months?",
      a: "New spots at two months are common and do not mean it has failed. Compare with the day you started. If there is no overall improvement, tell your dermatologist, and mention missed doses and whether you take it with food.",
    },
    {
      q: "How likely is acne to come back after Accutane?",
      a: "In a US study of 19,907 people, acne returned in 22.5% and 8.2% took isotretinoin again. Studies count relapse in different ways, so figures vary.",
    },
    {
      q: "Does a lower dose take longer?",
      a: "Yes. The AAD notes that a lower dose may make treatment last longer.",
    },
  ],
  sources: ["medline", "aadFaq", "aad", "dermnet", "nhs", "label", "ukLabel", "bad", "nice", "oilStudy", "lowDoseCohort", "relapseStudy", "bathAfter", "marks"],
};

export default guide;
