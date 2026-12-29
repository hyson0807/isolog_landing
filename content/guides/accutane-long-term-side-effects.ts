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
  lede: "Most side effects of isotretinoin clear within a few weeks of the last dose. A small number have been reported to continue after treatment, including changes in night vision, hearing and joints. Nobody has a reliable figure for how often that happens.",
  sections: [
    {
      h: "What usually clears, and what has been reported to last",
      p: [
        "The US label says most side effects seen in trials were reversible, but that some persisted after treatment stopped. Reported does not mean common, and it does not always mean isotretinoin was the cause.",
      ],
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
      h: "Mood and sexual side effects: what is not known",
      p: [
        "The UK regulator reviewed these in 2023, including reports from patients and families. It concluded that gaps in the evidence meant it could not say isotretinoin definitely caused many of the short-term or long-term psychiatric and sexual side effects. It still tightened monitoring.",
        "The American Academy of Dermatology says large studies do not show a higher risk of depression. Individual reports exist all the same. If your mood changes, or you have thoughts of harming yourself, stop taking isotretinoin and get medical help right away.",
      ],
    },
    {
      h: "Fertility and future pregnancies",
      p: [
        "The British Association of Dermatologists says there is no evidence that isotretinoin affects fertility, and that one month after stopping, pregnancy carries no additional risk to the baby. During treatment and that first month the risk is severe. See [what continues after your last dose](/guides/how-long-does-accutane-stay-in-your-system).",
      ],
    },
    {
      h: "Taking Accutane for a long time",
      p: [
        "A usual course is 5 to 8 months. DermNet notes that isotretinoin may be prescribed for years, usually at a [low dose](/guides/low-dose-accutane) or on and off, for example for persistent acne or rosacea.",
        "Longer use has its own questions. The US label says there is some evidence that long-term, high-dose or repeated courses affect muscles, joints and bones more than a single course does. DermNet reports that a large review suggested use for over a year may raise the risk of inflammatory bowel disease.",
        "So a long plan needs a prescriber who keeps checking it with you, including [blood tests](/guides/accutane-blood-tests).",
      ],
    },
    {
      h: "If something has not gone away",
      ul: [
        "Tell your dermatologist, even if treatment ended months ago.",
        "Say when it started, what dose you were on and whether it is changing.",
        "Get changes in vision or hearing checked soon. The label advises specialist care for both.",
        "You can report it yourself: FDA MedWatch in the US, the Yellow Card scheme in the UK.",
      ],
    },
    {
      h: "Why a record helps",
      p: [
        "Months later it is hard to remember when a symptom began. IsoLog keeps the date and dose of every check-in, with dryness and breakouts next to them, so you can show what changed and when. For anything else, [keep a short note](/guides/how-to-track-accutane-side-effects).",
      ],
    },
  ],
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
      q: "Does Accutane affect fertility later in life?",
      a: "The British Association of Dermatologists says there is no evidence that isotretinoin affects fertility. Avoid pregnancy during treatment and for 1 month after stopping.",
    },
  ],
  sources: ["label", "bad", "mhraReview", "aadSkin", "aadFaq", "dermnet"],
};

export default guide;
