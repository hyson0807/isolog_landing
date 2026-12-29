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
    "A few weeks into isotretinoin, many people reach the end of the day and notice that **their face is not shiny**. If you have carried blotting paper since you were fourteen, that can feel like the best part. This page explains why it happens, how fast, and whether it stays.",
  ],
  sections: [
    {
      h: "What the oil was doing",
      body: [
        {
          photo: "oil-paper",
          alt: "A hand holding translucent blotting paper with faint oil marks up to the light",
        },
        "The oil is called **sebum**. In normal amounts it keeps skin supple and slows water loss. In large amounts it helps block pores and feeds the bacteria involved in acne.",
        "You cannot wash the problem away. Oil is made in **glands under the surface**, and a stronger cleanser only strips what has already come out.",
      ],
    },
    {
      h: "What isotretinoin changes",
      body: [
        "It works at the source. The [US label](src:label) describes a **reduction in the size of the oil glands**, along with less oil coming out of them. The [British Association of Dermatologists](src:bad) adds that it cuts keratin, the outer layer of skin that can plug a pore.",
        "With less oil there are fewer blocked pores, fewer bacteria and less inflammation. The [American Academy of Dermatology](src:aadFaq) calls it the only acne treatment that acts on **all four causes**, which is why it can work when others have not.",
        "It is quick, too. In a [1980 trial](src:oilStudy), oil output had fallen by **75% at week 4**. Spots take longer to follow, so less shine with the same number of spots is a normal stage. Here is [when clearer skin usually comes](/guides/how-long-does-accutane-take-to-work).",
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
        "Usually, at least in part, and how fast varies a lot. A [small study](src:oilAfter) measured 20 people after they stopped. In 7 of them, oil was **back to its old level by week 30**. In 8 others it was still 30% to 80% lower as late as week 80. The US label calls the decrease temporary and says it depends on the dose and how long you were treated.",
        "Oil coming back does **not mean acne is coming back**. DermNet says at least half of patients have a long-lasting response after one adequate course. If breakouts do return, tell your dermatologist early.",
      ],
    },
    {
      h: "Can you take it only for oily skin?",
      body: [
        "Isotretinoin is approved for **severe acne that has not responded to other treatment**. [DermNet](src:dermnet) lists very oily skin, called seborrhea, among the conditions some doctors also use it for. That is a decision for a dermatologist, because the cautions stay the same, including the [strict ban on use in pregnancy](/guides/what-to-avoid-on-accutane).",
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
    {
      q: "Why does isotretinoin make skin so dry?",
      a: "Because it reduces sebum, the oil that protects the skin barrier and slows water loss.",
    },
  ],
  sources: ["label", "oilStudy", "oilAfter", "bad", "aadFaq", "dermnet", "review", "nhs"],
};

export default guide;
