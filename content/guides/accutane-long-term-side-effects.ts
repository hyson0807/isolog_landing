import type { Guide } from "./types";

const guide: Guide = {
  slug: "accutane-long-term-side-effects",
  category: "Side effects",
  published: "2026-12-29",
  updated: "2026-12-29",
  title: "Accutane Long-Term Side Effects: What Can Last",
  h1: "Accutane long-term side effects: what clears and what can last",
  description:
    "Most isotretinoin (Accutane) side effects clear within weeks of stopping. A few have been reported to last. What the FDA label and regulators say.",
  summary: "What clears after you stop, what can last, and what is not known.",
  cover: {
    photo: "long-cover",
    alt: "A small figure walking away along a misty country road at dawn",
    text: "What clears,\nand what can last",
  },
  takeaways: [
    "Most side effects clear within a few weeks of the last dose.",
    "A small number have been reported to last, including changes in night vision, hearing and joints.",
    "There is no reliable figure for how often that happens. If something has not cleared a month or two after your last dose, have it checked.",
  ],
  intro: [
    "Search for this and you will find two kinds of page. One says there is nothing to worry about, and the other says isotretinoin ruined someone's life. **Neither tells you what is known and what is not.** This page does, using the US label, the UK regulator, dermatology associations and recent large studies.",
  ],
  sections: [
    {
      h: "What usually clears, and what has been reported to last",
      body: [
        "The [US label](src:label) says most side effects seen in trials were reversible, but that some persisted after treatment stopped. **Reported does not mean common**, and it does not always mean isotretinoin was the cause.",
        {
          table: {
            caption: "After the last dose, according to the FDA label and dermatology associations",
            head: ["Side effect", "Usually", "Reported in some people"],
            rows: [
              ["Dry lips and skin", "Clears within weeks", "Not listed as lasting"],
              ["Dry eyes", "Clears within weeks", "Continues, in rare cases"],
              ["Night vision", "Returns to normal", "Stays reduced"],
              ["Joint and muscle pain", "Clears quickly", "Continues"],
              ["Hair thinning", "Grows back", "Continues"],
              ["Hearing loss or ringing", "Not a common effect", "Hearing loss continues"],
              ["Sexual function", "Rarely reported", "Continues after stopping"],
            ],
          },
        },
        {
          photo: "long-dusk",
          alt: "A dim street at dusk with lamps just turning on",
          caption: "Dusk is when a change in night vision tends to show. If it does not pass, get your eyes checked.",
        },
      ],
    },
    {
      h: "Mood and sexual side effects",
      body: [
        "On **mood**, the large studies are reassuring. A [2024 analysis](src:moodMeta) of 25 studies and 1.6 million people found no higher risk of psychiatric conditions. Two to four years after treatment, people who had taken isotretinoin were slightly less likely to have attempted suicide than people who had not.",
        "On **sexual function**, much less is known. The [British Association of Dermatologists](src:bad) describes rare reports of low sex drive, erection problems, vaginal dryness and reduced sensation, some of which continued after stopping. It says nobody knows how often this happens.",
        "The UK regulator [reviewed both in 2023](src:mhraReview), including reports from patients and families. It concluded that gaps in the evidence meant it **could not say isotretinoin definitely caused** many of these effects, and it tightened monitoring all the same.",
        "Either way, the advice is the same. If your mood changes, or you have thoughts of harming yourself, **stop taking isotretinoin and get medical help right away**. If your sexual function changes, tell your prescriber early, even if it is awkward to bring up.",
      ],
    },
    {
      h: "Bowel disease: where sources disagree",
      body: [
        "[DermNet](src:dermnet) reports that a large review suggested use for **over a year** may raise the risk of inflammatory bowel disease. The [American Academy of Dermatology](src:aadSkin) says research to date does not show a link, and that isotretinoin might possibly unmask a condition that was already there.",
        "Both agree on what to do. Severe stomach pain, ongoing diarrhea or bleeding means **contacting your prescriber straight away**, whatever the cause turns out to be.",
      ],
    },
    {
      h: "Fertility, for women and men",
      body: [
        "The [British Association of Dermatologists](src:bad) says there is **no evidence that isotretinoin affects fertility**, and that one month after stopping, pregnancy carries no additional risk to the baby. During treatment and that first month the risk is severe. See [what continues after your last dose](/guides/how-long-does-accutane-stay-in-your-system).",
        "For men, DermNet says isotretinoin has **no effect on sperm or male fertility**. Tiny amounts do reach semen. The [UK label](src:ukLabel) says that is not enough to be linked with birth defects. If your partner is pregnant or planning to be, tell your prescriber anyway, and never share your capsules.",
      ],
    },
    {
      h: "Height, for teenagers",
      body: [
        "Labels warn that isotretinoin may stop long bones growing too early, which understandably worries parents. A [2026 study](src:heightStudy) of 379,196 young adults in Denmark found **no loss of adult height** in those who had taken it for acne. The difference was about 0.3 cm, and in their favor.",
        "Back pain is common in this age group. In a trial of 12 to 17 year olds, the US label counted it in **29%**, and joint pain in 22%, so ask about both and report them early.",
      ],
    },
    {
      h: "Staying on it for a long time",
      body: [
        "A usual course is 5 to 8 months. Some people take it for much longer. DermNet notes that isotretinoin may be prescribed for years, usually at a [low dose](/guides/low-dose-accutane) or on and off, for persistent acne or rosacea.",
        "The US label is stricter. It says long-term use, even in low doses, **has not been studied and is not recommended**, and that there is some evidence that long-term, high-dose or repeated courses affect muscles, joints and bones more than a single course does.",
        "That does not make every long plan wrong. It means the plan needs a prescriber who keeps asking **whether you still need it**, and who checks your [blood tests](/guides/accutane-blood-tests) along the way.",
      ],
    },
    {
      h: "If something has not gone away",
      body: [
        {
          photo: "long-notes",
          alt: "Three worn pocket notebooks tied with string on an old desk",
        },
        {
          ul: [
            "**Tell your dermatologist**, even if treatment ended months ago.",
            "Say when it started, what dose you were on and whether it is changing.",
            "Get changes in vision or hearing checked soon. The label advises specialist care for both.",
            "**Report it yourself**: FDA MedWatch in the US, the Yellow Card scheme in the UK. Reports from patients are part of how these lists get better.",
          ],
        },
      ],
    },
  ],
  next: "how-long-does-accutane-stay-in-your-system",
  app: {
    h: "Dates are the first thing you forget",
    text: "Months later it is hard to say when a symptom began. IsoLog keeps the **date and dose of every check-in**, with dryness and breakouts next to them. For anything else, [keep a short note](/guides/how-to-track-accutane-side-effects).",
    screen: "calendar",
  },
  faqs: [
    {
      q: "Does Accutane have permanent side effects?",
      a: "Most side effects clear after treatment. The US label says some persisted, with reports of lasting changes in night vision, hearing, joints and hair. How often this happens is not known.",
    },
    {
      q: "How long do Accutane side effects last after stopping?",
      a: "The British Association of Dermatologists says common side effects usually resolve a few weeks after stopping. See your prescriber about anything that lasts longer.",
    },
    {
      q: "Is it safe to take Accutane long term?",
      a: "It is sometimes prescribed for years, usually at a low dose. Longer or repeated courses may affect muscles, joints and bones more than one course, so it needs regular review by your prescriber.",
    },
    {
      q: "Does Accutane stunt growth?",
      a: "Labels carry a warning about early bone closure in teenagers, based on individual reports. A 2026 study of 379,196 people in Denmark found no loss of adult height in those who took isotretinoin for acne.",
    },
    {
      q: "Does Accutane affect fertility later in life?",
      a: "The British Association of Dermatologists says there is no evidence that isotretinoin affects fertility. Avoid pregnancy during treatment and for 1 month after stopping.",
    },
  ],
  sources: ["label", "ukLabel", "bad", "mhraReview", "moodMeta", "heightStudy", "aadSkin", "aadFaq", "dermnet"],
};

export default guide;
