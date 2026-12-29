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
    "Your prescription says Claravis, the forum says Accutane, and your cousin in London is on Roaccutane. It sounds like three drugs to compare. It is **one drug with several names**: isotretinoin. What does change from box to box is smaller, and worth a minute.",
  ],
  sections: [
    {
      h: "Which name belongs where",
      body: [
        {
          table: {
            caption: "Names for isotretinoin capsules",
            head: ["Name", "Where you will hear it"],
            rows: [
              ["Isotretinoin", "Everywhere. It is the generic name."],
              ["Accutane", "The original US brand. People still use it for any version."],
              ["Roaccutane", "UK, much of Europe, Australia"],
              ["Reticutan", "UK"],
              ["Absorica, Amnesteem, Claravis, Myorisan, Zenatane", "United States"],
              ["Oratane", "New Zealand"],
              ["Isotinon", "South Korea"],
            ],
          },
        },
        "The original Accutane is [listed by MedlinePlus](src:medline) as **no longer on the market** in the US. The name outlived it, in the way people say Kleenex. If a US pharmacist hands you a box with a name you do not know, look for the word isotretinoin on it.",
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
        "For the effect and the side effects, the active ingredient is what counts, and it is **the same in all of them**. So are [the precautions](/guides/what-to-avoid-on-accutane), including the ones on pregnancy.",
        "Food is where they can differ. Ordinary isotretinoin needs a meal with some fat: DermNet says absorption may be **halved on an empty stomach**. A newer type called isotretinoin-lidose can be taken without food. That is why swapping one for the other is a question for your pharmacist, even when the milligrams match.",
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
        "And do not buy it online to save the trip. MedlinePlus says plainly **not to buy isotretinoin over the internet**, because it skips the checks that keep it safe.",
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
      a: "The original Accutane brand was discontinued in the United States, but isotretinoin is widely available under other brand names and as a generic.",
    },
    {
      q: "Can I switch between isotretinoin brands?",
      a: "Only with your pharmacist or prescriber. Strengths and formulations differ between products.",
    },
  ],
  sources: ["medline", "nhs", "dermnet"],
};

export default guide;
