import type { Guide } from "./types";

const guide: Guide = {
  slug: "accutane-vs-roaccutane",
  category: "Basics",
  published: "2026-12-23",
  updated: "2026-12-29",
  title: "Accutane vs Roaccutane vs Isotretinoin",
  h1: "Accutane vs Roaccutane vs isotretinoin: the names explained",
  description:
    "Accutane, Roaccutane, Claravis, Absorica and Isotinon are all isotretinoin. What the brand names mean, and where each one is used.",
  summary: "One medicine, many names. Which brand is used where.",
  cover: {
    photo: "names-cover",
    alt: "Plain white medicine boxes and blister packs laid out in a grid",
    text: "One medicine,\nmany names",
  },
  takeaways: [
    "Accutane, Roaccutane and isotretinoin are the same medicine.",
    "Which name you hear depends mostly on where you live.",
    "Do not swap products on your own. Strengths differ, and so does how some are absorbed with food.",
  ],
  intro: [
    "Your prescription says Claravis, the forum says Accutane, and your cousin in London is on Roaccutane. It sounds like three drugs to compare. It is **one drug with several names**: isotretinoin. A few things do change from box to box, though, and they matter when you pick up a refill.",
  ],
  sections: [
    {
      h: "Which name is used where",
      body: [
        {
          table: {
            caption: "Names for isotretinoin capsules",
            head: ["Name", "Where you will hear it"],
            rows: [
              ["Isotretinoin", "Everywhere. It is the generic name."],
              ["Accutane", "United States. Also what many people call any version."],
              ["Roaccutane", "UK, much of Europe, Australia"],
              ["Reticutan", "UK"],
              ["Absorica, Amnesteem, Claravis, Myorisan, Zenatane", "United States"],
              ["Oratane", "New Zealand"],
              ["Isotinon", "South Korea"],
            ],
          },
        },
        "You may read that Accutane was discontinued. The original version was, but **the name is back** and is [sold in the US today](src:aadSkin). Most people who say Accutane mean any isotretinoin, so whatever name is on your box, look for the word isotretinoin.",
      ],
    },
    {
      h: "Does the brand matter?",
      body: [
        {
          photo: "names-capsules",
          alt: "Three amber softgel capsules of slightly different sizes on white paper",
          caption: "Size and color are up to the manufacturer. Check the strength in milligrams on the box.",
        },
        "Not for how well it works. The active ingredient is **the same in all of them**, and so are the side effects and [the precautions](/guides/what-to-avoid-on-accutane), including the ones on pregnancy.",
        "It can matter for **how you take it**. Most versions need a meal with some fat, because your body [may absorb only half](src:dermnet) on an empty stomach. Absorica and Absorica LD can be taken without food.",
        "Those two are also not equal to each other. Your body takes up more from Absorica LD, so they [cannot be swapped milligram for milligram](src:absorica). Leave any switch to your prescriber or pharmacist.",
      ],
    },
    {
      h: "If the box looks different this month",
      body: [
        {
          photo: "names-counter",
          alt: "A pharmacist's hands comparing two plain medicine boxes",
        },
        "Pharmacies change suppliers, so a new name or a new color is usually nothing to worry about. Before you leave the counter, check **three things**.",
        {
          ul: [
            "Does it say isotretinoin?",
            "Is the **strength per capsule** the same as before? Two 20 mg capsules replacing one 40 mg is an easy thing to get wrong at home.",
            "Do the instructions about food still apply?",
          ],
        },
        "However long the wait at the pharmacy, [do not buy isotretinoin over the internet](src:medline). That skips **the checks that keep it safe**.",
      ],
    },
  ],
  next: "ipledge-program",
  app: {
    h: "Works with whatever is on the box",
    text: "Because they are all isotretinoin, a course is tracked the same way: **milligrams per dose**, added up to a [cumulative dose](/guides/accutane-cumulative-dose-calculator). You set the strength in IsoLog, and the total carries on when the brand changes.",
    screen: "dosage",
  },
  faqs: [
    {
      q: "Is Roaccutane the same as Accutane?",
      a: "Yes. Both are brand names for isotretinoin. Roaccutane is the name used in the UK, Europe and Australia.",
    },
    {
      q: "Is Accutane still sold?",
      a: "Yes, in the United States. The original version was discontinued, but the American Academy of Dermatology lists Accutane among the isotretinoin brands available today. Isotretinoin is also sold under other brand names and as a generic.",
    },
  ],
  sources: ["aadSkin", "medline", "absorica", "nhs", "dermnet"],
};

export default guide;
