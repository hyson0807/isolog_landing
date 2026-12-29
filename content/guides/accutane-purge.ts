import type { Guide } from "./types";

const guide: Guide = {
  slug: "accutane-purge",
  category: "Side effects",
  published: "2026-12-23",
  updated: "2026-12-29",
  title: "Accutane Purge: How Long It Lasts, Who Gets It",
  h1: "Accutane purge: how long it lasts and who gets it",
  description:
    "The Accutane purge is not a normal stage everyone goes through. In one study about 1 in 3 people flared. How long it lasts and what lowers the odds.",
  summary: "Most people do not get one. How long it lasts and what helps.",
  cover: {
    photo: "purge-cover",
    alt: "A hand wiping a clear stripe across a steamed up bathroom mirror",
    text: "The purge:\nmost people skip it",
  },
  takeaways: [
    "A purge is an early flare of acne. In a study of 244 patients, about one in three had one.",
    "Most flares were mild. Severe ones happened in 4.5%.",
    "If yours is painful, scarring or getting worse, call your dermatologist now. Do not wait it out.",
  ],
  intro: [
    "You start isotretinoin to get rid of acne, and two weeks later you have more of it. Online you will read that this is **the purge**, that everyone goes through it, and that it proves the medicine is working. Two of those three things are wrong.",
  ],
  sections: [
    {
      h: "Does everyone purge?",
      body: [
        "No. The [American Academy of Dermatology](src:aadSkin) (AAD) says acne getting worse at the start does not happen often. A [2008 study](src:flareStudy) counted it, and **about two thirds of patients had no flare at all**.",
        {
          table: {
            caption: "Flares in 244 people starting isotretinoin (European Journal of Dermatology, 2008)",
            head: ["What happened", "Share of patients"],
            rows: [
              ["No flare recorded", "68%"],
              ["Mild flare", "18%"],
              ["Moderate flare", "10%"],
              ["Severe flare", "4.5%"],
            ],
          },
        },
        "Why does it feel universal? People whose skin quietly improves **rarely post about it**. If you go looking for purge stories, you will find the third who had one.",
      ],
    },
    {
      h: "Is it a sign that it is working?",
      body: [
        "It is not a sign either way. MedlinePlus says acne may get worse at the beginning and that this **does not mean the medicine has failed**. Not flaring does not mean it has failed either, since most people do not. [Full results take longer](/guides/how-long-does-accutane-take-to-work) for everyone.",
      ],
    },
    {
      h: "How long does it last?",
      body: [
        {
          photo: "purge-weeks",
          alt: "Blank calendar sheets pinned to a cork board, with crumpled ones on the desk below",
        },
        "The AAD puts it at **1 to 2 months** before acne begins to clear. The [British Association of Dermatologists](src:bad) describes a few days or weeks. Either way it is a phase at the start and not the shape of the whole course.",
        "Those numbers are not a reason to sit through a bad one. Tell your dermatologist about any flare, and **do not wait out two months** if it is getting worse.",
      ],
    },
    {
      h: "Can you avoid it?",
      body: [
        "You cannot rule it out, but the starting dose matters. [DermNet](src:dermnet) lists flares as a particular risk when the starting dose is **above 0.5 mg per kilogram a day**. For a 60 kg person that is more than 30 mg.",
        "In the 2008 study, severe flares were more likely in men and in people who began with severe acne, many blackheads and whiteheads, or nodules on the trunk. If that sounds like you, ask before you start whether **a lower first dose** makes sense. Do not lower it yourself.",
      ],
    },
    {
      h: "What helps while it lasts",
      body: [
        {
          photo: "purge-hands",
          alt: "Hands folded in a lap on the edge of a bathtub, next to a towel and a cream tube",
          caption: "Leaving your skin alone is harder than it sounds, and it is most of the job.",
        },
        {
          ul: [
            "**Keep taking your prescribed dose** unless your prescriber changes it.",
            "**Leave spots alone.** Skin on isotretinoin is fragile and marks more easily.",
            "Keep skincare gentle: [moisturizer and sunscreen](/guides/accutane-dry-lips), no exfoliants or other acne treatments unless your prescriber says so.",
          ],
        },
        "Get in touch early if the flare is **severe, painful or scarring**. Severe flares can leave permanent scars, and your dermatologist can change the dose or add treatment.",
      ],
    },
  ],
  next: "how-long-does-accutane-take-to-work",
  app: {
    h: "A flare feels endless while you are in it",
    text: "A quick note on breakouts makes it obvious **when things turn**. IsoLog's skin log sits next to each dose and charts breakouts over your course. If company would help, here is [where people on Accutane talk to each other](/accutane-community).",
    screen: "community",
  },
  faqs: [
    {
      q: "How long does the Accutane purge last?",
      a: "The American Academy of Dermatology says acne may worsen for 1 to 2 months before it begins to clear. If it is severe or keeps getting worse, contact your dermatologist early.",
    },
    {
      q: "Does everyone purge on Accutane?",
      a: "No. In a study of 244 patients, 32% had a flare: 18% mild, 10% moderate and 4.5% severe. Most people did not have one.",
    },
    {
      q: "Is it bad if I do not purge on Accutane?",
      a: "No. Most people do not flare, and there is no need to flare for isotretinoin to work.",
    },
    {
      q: "How can I avoid the Accutane purge?",
      a: "There is no sure way. Flares are a particular risk when the starting dose is above 0.5 mg/kg a day, so ask your dermatologist about your first dose. Do not change it yourself.",
    },
  ],
  sources: ["flareStudy", "aadSkin", "bad", "dermnet", "medline", "consensus"],
};

export default guide;
