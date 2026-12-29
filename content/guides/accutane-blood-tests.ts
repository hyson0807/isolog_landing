import type { Guide } from "./types";

const guide: Guide = {
  slug: "accutane-blood-tests",
  category: "Daily life",
  published: "2026-12-23",
  updated: "2026-12-29",
  title: "Accutane Blood Tests & Monitoring Explained",
  h1: "Accutane blood tests and monitoring: what gets checked",
  description:
    "Which blood tests and pregnancy tests are done on isotretinoin (Accutane), why liver and blood fats are monitored, and how to get ready for a lab visit.",
  summary: "What gets checked, why, and how to prepare for a lab visit.",
  cover: {
    photo: "blood-cover",
    alt: "Gloved hands holding a cotton pad to the inside of an elbow in a bright clinic",
    text: "What are they\nchecking for?",
  },
  takeaways: [
    "Blood tests look at your liver and your blood fats. Problems there usually have no symptoms.",
    "How often you are tested depends on your country, dose and health. Monthly is not a universal rule.",
    "Fast if you are told to, and leave at least 36 hours after alcohol.",
  ],
  intro: [
    "You came about your skin, and now somebody wants your blood. The reason is that isotretinoin can change two things **you cannot feel**: how your liver is coping, and how much fat is in your blood. A test finds that early, while it is still simple to fix.",
  ],
  sections: [
    {
      h: "What gets checked, and why",
      body: [
        {
          table: {
            caption: "Tests commonly done during isotretinoin treatment",
            head: ["Test", "What it shows", "How often it changes"],
            rows: [
              [
                "Triglycerides",
                "A type of blood fat. Very high levels can inflame the pancreas.",
                "Marked rise in about 25%",
              ],
              ["Cholesterol", "The other main blood fats.", "Total rises in about 7%"],
              ["Liver enzymes", "Whether your liver is irritated.", "Raised in about 15%"],
              ["Blood count", "Red and white cells. Not done everywhere.", "Varies"],
              [
                "Pregnancy test",
                "Required for anyone who can become pregnant.",
                "Every month in the US",
              ],
            ],
          },
        },
        "The percentages come from trials, and in those trials the changes in blood fats [reversed when treatment stopped](src:label). A pregnancy test may be done on urine instead of blood.",
      ],
    },
    {
      h: "How to get ready for the test",
      body: [
        {
          photo: "blood-morning",
          alt: "An empty plate and a glass of water on a kitchen counter at sunrise",
          caption: "Ask when you book whether breakfast has to wait.",
        },
        {
          ul: [
            "**Ask whether to fast.** Blood fats are usually measured on an empty stomach. Your clinic will tell you for how long.",
            "**Leave alcohol out** for at least 36 hours. Here is [why the two do not mix](/guides/accutane-and-alcohol).",
            "**Skip the hard workout** the day before, or tell the clinic about it. Strenuous exercise can raise a muscle enzyme called CPK.",
            "**Take your capsule as usual**, unless you were told not to.",
            "**Ask whether you can drink water** while you fast. Usually you can.",
          ],
        },
      ],
    },
    {
      h: "What if a result comes back high?",
      body: [
        "It is common, and **it does not usually mean the end of treatment**. What happens next depends on which number it is and how high.",
        {
          table: {
            caption: "What happened to people with raised results, from the US label",
            head: ["Result", "What happened"],
            rows: [
              [
                "Triglycerides raised",
                "Some people brought them down with weight loss, less fat and alcohol, and a lower dose, while staying on treatment.",
              ],
              [
                "Liver enzymes raised",
                "Some settled with a lower dose, or while carrying on. If they do not settle, the medicine is stopped.",
              ],
            ],
          },
        },
        "Before you worry, think back over the last few days. **Eating before the test, drinking alcohol or a very hard workout** can all shift the numbers. Tell your prescriber about any of them.",
        "A normal test does not cancel out a symptom. Severe stomach pain, vomiting, dark urine, or yellow skin or eyes mean **stop taking isotretinoin and call right away**, even if your last test was normal.",
      ],
    },
    {
      h: "How often will you be tested?",
      body: [
        {
          photo: "blood-tubes",
          alt: "A single capped sample tube resting on a folded form",
        },
        "In the US, expect **a test before you start and at least one more in the first weeks**. After that it varies a lot. The US label suggests a test every week or two until your numbers settle, usually within about 4 weeks. Some dermatologists test healthy people [far less often](src:dermnet).",
        "You are likely to be tested more if you are on a high dose or a course of more than a year, if high blood fats run in your family, or if you have had hepatitis or drink a lot.",
        "Pregnancy testing is stricter. In the US, [iPLEDGE](/guides/ipledge-program) requires negative tests in a medical setting before you start, then **one every month**. Your prescriber can let you do the later ones at home.",
      ],
    },
    {
      h: "What to bring and what to ask",
      body: [
        "The visit is also where your dose gets decided, so bring **your dose history**: what you took, what you missed, and when the dose changed. Add the [side effects you wrote down](/guides/how-to-track-accutane-side-effects) as they happened.",
        "Then ask three questions. **Were any results out of range? Does that change my dose? When is the next one?** If you were told a number was “a bit high,” ask what it was, so you can compare it next time.",
      ],
    },
  ],
  next: "how-to-track-accutane-side-effects",
  app: {
    h: "Walk in with the record ready",
    text: "IsoLog keeps your **running total, day of treatment, skin log and drinking plans** in one place. Iso, the counselor in the app, can help you line up questions before the appointment.",
    screen: "counselor",
  },
  faqs: [
    {
      q: "What blood tests are done on Accutane?",
      a: "Typically blood fats (cholesterol and triglycerides) and liver function tests, sometimes a blood count, plus pregnancy tests for anyone who can become pregnant.",
    },
    {
      q: "Do I need to fast before an Accutane blood test?",
      a: "Ask your clinic. Triglyceride tests are often done after fasting, but the instruction comes from the lab or your prescriber.",
    },
  ],
  sources: ["label", "dermnet", "fdaIpledge", "nhs", "aadSafety"],
};

export default guide;
