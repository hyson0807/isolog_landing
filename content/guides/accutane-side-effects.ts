import type { Guide } from "./types";

const guide: Guide = {
  slug: "accutane-side-effects",
  category: "Side effects",
  published: "2026-12-29",
  updated: "2026-12-29",
  title: "Accutane Side Effects: How Common, When They Start",
  h1: "Accutane side effects: how common they are and when they start",
  description:
    "Isotretinoin (Accutane) side effects with real numbers: dry lips, joint pain, blood fats, mood and more. When they start, and which ones cannot wait.",
  summary: "The common ones with numbers, and the ones that cannot wait.",
  lede: "Dry lips and skin affect nearly everyone at full dose. Aches, an acne flare and changes in blood tests are less common, and most of it clears after treatment. Some symptoms mean you should stop and get help right away, and they are listed first.",
  sections: [
    {
      h: "Stop and get medical help now",
      p: [
        "MedlinePlus says to stop taking isotretinoin and call your doctor or get emergency treatment immediately for symptoms like these. Its full list is longer. The same goes for low mood, unusual behavior, thoughts of harming yourself, or a possible pregnancy.",
      ],
      ul: [
        "Headache, blurred vision, dizziness or fainting.",
        "Stomach pain, vomiting, diarrhea or rectal bleeding.",
        "Chest pain or trouble breathing.",
        "Back, bone, joint or muscle pain, or muscle weakness.",
        "Yellow skin or eyes, or dark urine.",
        "Rash, blistering skin, or swelling of the face, lips or throat.",
        "Trouble hearing, or ringing in the ears.",
      ],
    },
    {
      h: "How common each side effect is",
      table: {
        caption: "Figures from the FDA label, DermNet and a 2008 study of 244 patients",
        head: ["Side effect", "How common"],
        rows: [
          ["Dry, cracked lips", "Everyone at 1 mg/kg a day"],
          ["Raised triglycerides (blood fats)", "About 25%, marked rise"],
          ["Early flare of acne", "32%, severe in 4.5%"],
          ["Muscle and joint symptoms", "About 16% in one trial"],
          ["Raised liver enzymes", "About 15%, mild to moderate"],
          ["Back pain in ages 12 to 17", "About 29%"],
        ],
      },
      p: [
        "Dose makes a big difference. DermNet says nearly everyone has some side effects at 1 mg per kilogram a day, while most people have none at 0.1 mg per kilogram. Here is [how low-dose treatment works](/guides/low-dose-accutane). The brand does not change the list, because [Accutane, Roaccutane and generics](/guides/accutane-vs-roaccutane) are the same medicine.",
      ],
    },
    {
      h: "When side effects start",
      ul: [
        "First 1 to 2 months: if your acne is going to [flare](/guides/accutane-purge), this is when. Most people do not get one.",
        "As your dose goes up: [dryness](/guides/accutane-dry-lips) of the lips, skin, eyes and nose follows the dose, because isotretinoin [cuts the oil your skin makes](/guides/isotretinoin-for-oily-skin).",
        "Any time: night vision can change suddenly, so be careful driving after dark.",
        "Only in blood tests: changes in blood fats and liver enzymes usually have no symptoms, which is why [monitoring](/guides/accutane-blood-tests) matters.",
      ],
    },
    {
      h: "Side effects in women and men",
      p: [
        "Most side effects are the same for everyone. A few are not.",
      ],
      ul: [
        "Pregnancy: isotretinoin can cause severe birth defects and miscarriage. In the US, [iPLEDGE](/guides/ipledge-program) sets the rules on tests and birth control.",
        "Periods can become irregular or heavy.",
        "Vaginal dryness has been reported.",
        "Erection problems, lower sex drive and, rarely, breast tissue growth in men have been reported. Whether isotretinoin is the cause is not settled.",
      ],
    },
    {
      h: "Mood",
      p: [
        "The evidence is mixed. The American Academy of Dermatology says large studies do not show a higher risk of depression, and acne itself affects mood. The US label still warns about depression and suicidal thoughts. Tell someone close to you that you have started, so they can spot a change you might miss.",
      ],
    },
    {
      h: "What happens after you stop",
      p: [
        "The common ones usually resolve within a few weeks. A small number have been reported to last, which is covered in [long-term side effects](/guides/accutane-long-term-side-effects).",
      ],
    },
    {
      h: "Keeping track",
      p: [
        "Your dermatologist adjusts treatment around what you tell them. IsoLog saves dryness and breakouts with each dose, so you can show a pattern instead of trying to remember one. Here is [what to log and how often](/guides/how-to-track-accutane-side-effects).",
      ],
    },
  ],
  faqs: [
    {
      q: "What is the most common side effect of Accutane?",
      a: "Dry, cracked lips. DermNet says it affects everyone taking 1 mg per kilogram a day. Dry skin, eyes and nose are common too.",
    },
    {
      q: "When do Accutane side effects start?",
      a: "It depends on the effect. An acne flare comes in the first 1 to 2 months if it comes at all, dryness follows the dose, and night vision can change suddenly at any time.",
    },
    {
      q: "Do Accutane side effects go away?",
      a: "Common side effects usually resolve a few weeks after stopping. Some, such as changes in night vision, have been reported to last in a small number of people.",
    },
    {
      q: "Does a lower dose of Accutane have fewer side effects?",
      a: "Yes, in general. DermNet says most people have no side effects at 0.1 mg per kilogram a day. Your dose is a decision for your prescriber.",
    },
  ],
  sources: ["label", "dermnet", "medline", "bad", "aadSkin", "flareStudy"],
};

export default guide;
