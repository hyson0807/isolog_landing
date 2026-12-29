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
    "Your skin is the problem, so why does somebody want your blood? Because isotretinoin can change two things **you cannot feel**: how your liver is coping, and how much fat is in your blood. A test finds that early, while it is still simple to fix.",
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
        "The percentages come from the [US label](src:label), which also says the changes in blood fats **reversed when treatment stopped**. A raised result is common enough that your prescriber will have seen many. It usually leads to a repeat test or a dose change.",
      ],
    },
    {
      h: "How often will you be tested?",
      body: [
        {
          photo: "blood-tubes",
          alt: "A single capped sample tube resting on a folded form",
        },
        "Less than you might fear, or more, depending on where you live. The US label suggests checking blood fats before you start and then every week or two **until the response is clear**, which usually takes about 4 weeks.",
        "[DermNet](src:dermnet) takes a lighter view: in an otherwise healthy person, blood tests are generally not needed, though some countries require them. It does recommend them for people on a **high dose**, on a course of more than 12 months, or with risks such as a family history of high blood fats, viral hepatitis or high alcohol intake.",
        "Pregnancy testing is stricter. In the US, [iPLEDGE](/guides/ipledge-program) requires negative tests in a medical setting before you start, then **one every month**. Your prescriber can let you do the later ones at home.",
      ],
    },
    {
      h: "The day before and the morning of",
      body: [
        {
          photo: "blood-morning",
          alt: "An empty plate and a glass of water on a kitchen counter at sunrise",
          caption: "Ask when you book whether breakfast has to wait.",
        },
        {
          ul: [
            "**Ask whether to fast.** Blood fats are usually measured on an empty stomach. Your clinic will tell you for how long.",
            "**Leave alcohol out.** The US label says at least 36 hours. Here is [why the two do not mix](/guides/accutane-and-alcohol).",
            "**Do not skip your capsule** to improve the result, unless you were told to.",
          ],
        },
      ],
    },
    {
      h: "Getting more out of the visit",
      body: [
        "The blood is the quick part. The conversation is where your dose gets decided, so arrive with **your dose history**: what you took, what you missed, and when the dose changed. Add the [side effects you wrote down](/guides/how-to-track-accutane-side-effects) as they happened.",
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
      q: "How often do you need blood work on isotretinoin?",
      a: "It depends on your country, dose and risk factors. Your prescriber sets the schedule. In the US, people who can become pregnant need a pregnancy test every month, which can be done at home if the prescriber permits it.",
    },
    {
      q: "Do I need to fast before an Accutane blood test?",
      a: "Ask your clinic. Triglyceride tests are often done after fasting, but the instruction comes from the lab or your prescriber.",
    },
  ],
  sources: ["nhs", "dermnet", "aadSafety", "medline", "fdaIpledge", "label"],
};

export default guide;
