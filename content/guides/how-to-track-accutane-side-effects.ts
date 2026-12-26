import type { Guide } from "./types";

const guide: Guide = {
  slug: "how-to-track-accutane-side-effects",
  category: "Side effects",
  published: "2026-12-24",
  updated: "2026-12-26",
  title: "How to Track Accutane Side Effects",
  h1: "How to track Accutane side effects for your dermatologist",
  description:
    "What to log on isotretinoin (Accutane): dryness, joint pain, mood and headaches, how often to write it down, and which symptoms should not wait.",
  summary: "What to write down, how often, and which symptoms should not wait.",
  lede: "Write down three things a day: the dose you took, how dry you are, and anything new. That takes under a minute and gives your dermatologist a pattern to work with. A few symptoms should never wait for the next visit, and they are listed below.",
  sections: [
    {
      h: "Call now, do not just log it",
      p: [
        "These come from the MedlinePlus list of serious effects, which is longer. Its advice is to stop taking isotretinoin and call your doctor or get emergency medical treatment immediately. For the changes in mood, call the doctor right away. A log is for everything milder than this.",
      ],
      ul: [
        "Headache, blurred vision, or fainting.",
        "Stomach pain.",
        "Back, bone, joint or muscle pain, or muscle weakness.",
        "Trouble breathing.",
        "Sadness, anxiety, crying spells, irritability, hallucinations, or thoughts of harming yourself.",
      ],
    },
    {
      h: "What is worth logging",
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
      p: [
        "[Dry lips and skin](/guides/accutane-dry-lips) are the most common entries. An [early flare of acne](/guides/accutane-purge) is common too, and a weekly note shows when it turns.",
      ],
    },
    {
      h: "About joints, exercise and night driving",
      p: [
        "The NHS lists muscle and joint pain as a common side effect and advises against intense exercise, which can cause severe joint and muscle pain. MedlinePlus suggests talking to your doctor before hard physical activity such as sports.",
        "MedlinePlus also warns that isotretinoin can limit how well you see in the dark, sometimes suddenly. If that happens, write down when it started, tell your prescriber, and be very careful about driving at night.",
      ],
    },
    {
      h: "Turning the log into a better appointment",
      ul: [
        "Lead with what changed since last time, not with everything.",
        "Match symptoms to dose changes. Dryness that began the week your dose went up is useful to know.",
        "Bring your running total and any [missed doses](/guides/missed-accutane-dose).",
        "Write your questions down before you go. [Blood test results](/guides/accutane-blood-tests) are a good time to ask them.",
      ],
      p: [
        "Do not change your own dose because of what the log shows. That decision belongs to your prescriber.",
      ],
    },
    {
      h: "Doing it in an app",
      p: [
        "IsoLog puts the skin log next to the dose check-in, so dryness and breakouts are saved with the day they belong to. You can add drinking days to the same calendar, and Iso can help you prepare questions. For aches, mood and sleep, a line in your notes app works fine, or see [how IsoLog compares with Cleyra](/isolog-vs-cleyra), an iPhone app that rates joint discomfort and mood.",
      ],
    },
  ],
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
