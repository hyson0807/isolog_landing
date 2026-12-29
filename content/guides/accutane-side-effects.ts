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
  cover: {
    photo: "side-cover",
    alt: "A person in a grey sweater holding a warm mug at an open window, seen from behind",
    text: "Which side effects\nare normal?",
  },
  takeaways: [
    "Dry lips and dry skin affect nearly everyone at full dose. Most other effects are much less common.",
    "Side effects follow the dose, and the common ones usually clear a few weeks after stopping.",
    "A few symptoms mean stop and get help now. They are listed first.",
  ],
  intro: [
    "The leaflet that comes with isotretinoin is long and lists everything from chapped lips to seizures in the same small print. What it does not make obvious is **which ones you will probably get**, which ones are rare, and which ones cannot wait until Monday. This page sorts them.",
  ],
  sections: [
    {
      h: "Stop and get medical help now",
      body: [
        {
          photo: "side-urgent",
          alt: "A hand picking up a phone from a wooden table in a dim hallway",
        },
        "For symptoms like these, [MedlinePlus](src:medline) says to **stop taking isotretinoin** and call your doctor or get emergency treatment immediately. Its full list is longer.",
        {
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
        "The same goes for **low mood, unusual behavior, thoughts of harming yourself, or a possible pregnancy**. In the US you can call or text 988 at any hour if you are thinking about harming yourself.",
      ],
    },
    {
      h: "How common each side effect is",
      body: [
        "Real numbers exist for some of them. These come from the [US label](src:label), [DermNet](src:dermnet) and a [2008 study of 244 patients](src:flareStudy).",
        {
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
        },
        "**Dose makes the biggest difference.** DermNet says nearly everyone has some side effects at 1 mg per kilogram a day, while most people have none at 0.1 mg per kilogram. Here is [how low-dose treatment works](/guides/low-dose-accutane). Switching brand will not change the list, because [Accutane, Roaccutane and generics](/guides/accutane-vs-roaccutane) are the same medicine.",
      ],
    },
    {
      h: "When they start",
      body: [
        {
          photo: "side-night",
          alt: "Oncoming headlights with strong glare on a wet road, seen through a windshield",
          caption: "Night vision can change suddenly. Stronger glare from headlights is one way people notice.",
        },
        {
          ul: [
            "**First 1 to 2 months:** if your acne is going to [flare](/guides/accutane-purge), this is when. Most people do not get one.",
            "**As your dose goes up:** [dryness](/guides/accutane-dry-lips) of the lips, skin, eyes and nose follows the dose, because isotretinoin [cuts the oil your skin makes](/guides/isotretinoin-for-oily-skin).",
            "**After hard exercise:** aching muscles and joints.",
            "**Any time:** night vision can drop suddenly, so be careful driving after dark.",
            "**Only in blood tests:** changes in blood fats and liver enzymes usually have no symptoms, which is why [monitoring](/guides/accutane-blood-tests) matters.",
          ],
        },
      ],
    },
    {
      h: "What differs between women and men",
      body: [
        "Most side effects are the same for everyone. The one that matters most is not: isotretinoin can cause **severe birth defects and miscarriage**. In the US, [iPLEDGE](/guides/ipledge-program) sets the rules on tests and birth control.",
        {
          ul: [
            "Periods can become irregular or heavy.",
            "Vaginal dryness has been reported.",
            "Erection problems, lower sex drive and, rarely, breast tissue growth in men have been reported. Whether isotretinoin is the cause is not settled.",
          ],
        },
      ],
    },
    {
      h: "What about mood?",
      body: [
        "This is the one people worry about, and the evidence is genuinely mixed. The [American Academy of Dermatology](src:aadSkin) says large studies **do not show a higher risk** of depression, and that people on isotretinoin had fewer mental health conditions than those on other acne treatments. The US label still warns about depression and suicidal thoughts, because individual reports exist.",
        "You do not have to settle that debate to be safe. **Tell someone close to you** that you have started, and ask them to say so if you seem different. A change in mood is easier to see from outside.",
      ],
    },
    {
      h: "What happens after you stop",
      body: [
        "The common ones usually fade **within a few weeks** of the last dose. A small number have been reported to last, and the honest answer is that nobody knows how often. That has its own page: [long-term side effects](/guides/accutane-long-term-side-effects).",
      ],
    },
  ],
  next: "how-to-track-accutane-side-effects",
  app: {
    h: "Bring a pattern, not a memory",
    text: "Your dermatologist adjusts treatment around what you tell them. IsoLog saves **dryness and breakouts with each dose**, so you can show what changed when the dose did. Here is [what to log and how often](/guides/how-to-track-accutane-side-effects).",
    screen: "calendar",
  },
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
