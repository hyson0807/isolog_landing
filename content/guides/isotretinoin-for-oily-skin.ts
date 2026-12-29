import type { Guide } from "./types";

const guide: Guide = {
  slug: "isotretinoin-for-oily-skin",
  category: "Side effects",
  published: "2026-12-23",
  updated: "2026-12-29",
  title: "How Isotretinoin Reduces Oil (Sebum)",
  h1: "How isotretinoin reduces oil and sebum",
  description:
    "Isotretinoin (Accutane) shrinks the skin's oil glands and cuts sebum production. What that does for acne, and why it also causes dryness.",
  summary: "Why less sebum clears acne, and why it also dries you out.",
  cover: {
    photo: "oil-cover",
    alt: "A single golden drop of oil falling from a glass dropper",
    text: "Where does\nall the oil go?",
  },
  takeaways: [
    "Isotretinoin shrinks the skin's oil glands, so they make much less sebum.",
    "That is why it clears acne, and also why your lips crack.",
    "Oil drops within about 4 weeks. After treatment it comes back at least partly in most people, even when the acne does not.",
  ],
  intro: [
    "A few weeks into isotretinoin, many people reach the end of the day and notice that **their face is not shiny**. If you have carried blotting paper since you were fourteen, that can feel like the best part. The obvious next question is whether it lasts.",
  ],
  sections: [
    {
      h: "What the oil was doing to your skin",
      body: [
        {
          photo: "oil-paper",
          alt: "A hand holding translucent blotting paper with faint oil marks up to the light",
        },
        "The oil is called **sebum**, and you need some of it. It keeps skin supple and slows water loss. Too much of it helps block pores and feeds the bacteria involved in acne.",
        "You cannot wash the problem away. Oil is made in **glands under the surface**, and a stronger cleanser only strips what has already come out.",
      ],
    },
    {
      h: "How isotretinoin cuts oil, and how fast",
      body: [
        "It works at the source: it **shrinks** [the oil glands](src:label) themselves. It also reduces [the dead skin that plugs pores](src:bad). With less oil and fewer plugs, there are fewer bacteria and less inflammation. No other acne treatment [works on all four of those](src:aadFaq), which is why it can succeed when others have not.",
        "The oil goes quickly. In [one trial](src:oilStudy), it had fallen by **75% at week 4**. Spots take longer to follow, so if you are less shiny but still breaking out after a month, that is a normal stage. [Clearer skin usually comes later](/guides/how-long-does-accutane-take-to-work).",
      ],
    },
    {
      h: "Why you get so dry",
      body: [
        {
          photo: "oil-dry",
          alt: "Dry cracked ground with one patch of moist earth in low sun",
        },
        "The same change that clears acne brings [dry lips](/guides/accutane-dry-lips), dry skin, dry eyes and a dry nose. It follows the dose, so **more milligrams usually means more dryness**.",
        "Your old routine for oily skin is now too harsh. Toners, scrubs and acids are likely to sting, and foaming cleansers can be too stripping. Switch to a gentle cleanser and a plain moisturizer **in the first week**, before it starts to hurt.",
      ],
    },
    {
      h: "Does the oil come back?",
      body: [
        "Usually, at least in part, but how soon varies a lot. When researchers [followed 20 people after they stopped](src:oilAfter), about a third had **all their oil back within 30 weeks**. About as many were still clearly less oily a year and a half later. A higher dose and a longer course tend to make it last.",
        "Oil coming back does **not mean acne is coming back**. At least half of patients [stay clear for a long time](src:dermnet) after one full course. If breakouts do return, tell your dermatologist early.",
      ],
    },
    {
      h: "Can you take it only for oily skin?",
      body: [
        "Sometimes, but it is not what the medicine is approved for. Isotretinoin is meant for **severe acne that has not responded to other treatment**, and [some doctors also use it](src:dermnet) for very oily skin. Expect a careful conversation, because every risk stays the same, including the [strict ban on use in pregnancy](/guides/what-to-avoid-on-accutane).",
      ],
    },
  ],
  next: "accutane-dry-lips",
  app: {
    h: "Watch the trade as it happens",
    text: "Fewer breakouts on one side, more dryness on the other. IsoLog charts **both across your course**, so you can see whether the balance is right and show your dermatologist when it is not.",
    screen: "dosage",
  },
  faqs: [
    {
      q: "Does Accutane permanently reduce oil?",
      a: "Not reliably. Oil drops sharply during treatment and the US label calls the decrease temporary. In a small study, some people were back to their old level within 30 weeks, and others were still less oily after 80 weeks.",
    },
    {
      q: "Can I take isotretinoin just for oily skin?",
      a: "Isotretinoin is prescribed for acne, typically severe or treatment-resistant acne. Whether it is appropriate is a decision for a dermatologist.",
    },
  ],
  sources: ["label", "oilStudy", "oilAfter", "bad", "aadFaq", "dermnet"],
};

export default guide;
