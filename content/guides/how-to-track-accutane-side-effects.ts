import type { Guide } from "./types";

const guide: Guide = {
  slug: "how-to-track-accutane-side-effects",
  category: "Side effects",
  published: "2026-12-24",
  updated: "2026-12-29",
  title: "How to Track Accutane Side Effects",
  h1: "How to track Accutane side effects for your dermatologist",
  description:
    "What to log on isotretinoin (Accutane): dryness, joint pain, mood and headaches, how often to write it down, and which symptoms should not wait.",
  summary: "What to write down, how often, and which symptoms should not wait.",
  cover: {
    photo: "track-cover",
    alt: "A person sitting on a bed in the evening writing a line in a small notebook",
    text: "One minute a day,\na better visit",
  },
  takeaways: [
    "Write down three things a day: the dose you took, how dry you are, and anything new.",
    "Look for patterns against your dose, and lead with what changed at your next visit.",
    "Some symptoms should never go in a log first. Call about those.",
  ],
  intro: [
    "“So, how has it been?” Your dermatologist has ten minutes, you have a month to summarize, and what comes out is “fine, I think.” Then you remember the knee pain in the parking lot. A **short daily log** fixes that, and it takes less time than putting on lip balm.",
  ],
  sections: [
    {
      h: "Call now, do not just log it",
      body: [
        "These come from the [MedlinePlus](src:medline) list of serious effects, which is longer. Its advice is to **stop taking isotretinoin** and call your doctor or get emergency medical treatment immediately. For the changes in mood, call the doctor right away. A log is for everything milder than this.",
        {
          ul: [
            "Headache, blurred vision, or fainting.",
            "Stomach pain.",
            "Back, bone, joint or muscle pain, or muscle weakness.",
            "Trouble breathing.",
            "Sadness, anxiety, crying spells, irritability, hallucinations, or thoughts of harming yourself.",
          ],
        },
      ],
    },
    {
      h: "What is worth writing down",
      body: [
        "Not everything. A log you keep for six months beats a perfect one you drop in week two, so **three daily items** are enough and the rest can wait until it happens.",
        {
          table: {
            caption: "A simple daily and weekly log",
            head: ["What", "How often", "What to write"],
            rows: [
              ["Dose", "Every dose day", "Milligrams taken, or missed"],
              ["Lips, skin, eyes, nose", "Daily", "None, mild or bad. Note nosebleeds"],
              ["Breakouts", "Daily or weekly", "Fewer, same or more than last week"],
              ["Aches after exercise", "When it happens", "Where, how long, what you did"],
              ["Mood and sleep", "Weekly", "Any change from your normal"],
              ["Alcohol", "When you drink", "The date, next to your doses"],
            ],
          },
        },
        "[Dry lips and skin](/guides/accutane-dry-lips) will be your most common entries. If you are one of those who get an [early flare of acne](/guides/accutane-purge), a weekly note shows when it turns. For how common each one is, see [Accutane side effects](/guides/accutane-side-effects).",
      ],
    },
    {
      h: "Two that are easy to miss",
      body: [
        {
          photo: "track-run",
          alt: "A runner sitting on outdoor steps holding a sore knee",
          caption: "Sore after a run you have done a hundred times? Write down the date and the distance.",
        },
        "**Aches after exercise.** It is easy to blame the gym. The [NHS](src:nhsSide) lists muscle and joint pain as a side effect and advises against too much intense exercise, which can cause severe joint and muscle pain. MedlinePlus suggests talking to your doctor before hard physical activity such as sports.",
        "**Night vision.** Isotretinoin can limit how well you see in the dark, sometimes suddenly. If headlights start to glare or a dark room takes longer to adjust to, write down when it began, tell your prescriber, and be very careful about driving at night.",
      ],
    },
    {
      h: "Turning the log into a better appointment",
      body: [
        {
          photo: "track-visit",
          alt: "A small notebook on a person's lap in a quiet waiting room",
        },
        "Read it in the waiting room and pull out three lines. For example: “Dose went from 30 to 40 mg on the 5th. Lips got much worse from the 9th. Knees ached after two runs.” That gives your dermatologist **something to act on**.",
        {
          ul: [
            "Lead with **what changed** since last time, not with everything.",
            "Match symptoms to dose changes.",
            "Bring your running total and any [missed doses](/guides/missed-accutane-dose).",
            "Write your questions down. [Blood test results](/guides/accutane-blood-tests) are a good time to ask them.",
          ],
        },
        "Do not change your own dose because of what the log shows. That decision belongs to your prescriber.",
      ],
    },
  ],
  next: "accutane-blood-tests",
  app: {
    h: "A log that sits next to the dose",
    text: "IsoLog puts the **skin log in the dose check-in**, so dryness and breakouts are saved with the day they belong to. Drinking days go on the same calendar, and Iso can help you prepare questions. For aches, mood and sleep, a line in your notes app works fine.",
    screen: "calendar",
  },
  faqs: [
    {
      q: "What Accutane side effects should I tell my doctor about right away?",
      a: "MedlinePlus says to stop isotretinoin and call your doctor or get emergency treatment for serious symptoms such as headache, blurred vision, stomach pain, joint or muscle pain, or trouble breathing. Changes in mood or thoughts of self-harm also need a call right away.",
    },
    {
      q: "What are the most common side effects of Accutane?",
      a: "Dryness comes first: cracked lips, dry skin, dry eyes and a dry nose. The NHS also lists muscle and joint pain, headaches and skin that is easily irritated by the sun.",
    },
    {
      q: "How often should I log side effects on isotretinoin?",
      a: "A quick note with each dose is enough for dryness and breakouts. Add anything new on the day it happens, and look back once a week.",
    },
  ],
  sources: ["medline", "nhsSide", "nhs"],
};

export default guide;
