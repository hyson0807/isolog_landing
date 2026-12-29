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
    "The drop is temporary. Oil usually returns to some degree, even when the acne does not.",
  ],
  intro: [
    "A few weeks into isotretinoin, people notice the same odd thing: they reach the end of the day and **their face is not shiny**. For someone who has carried blotting paper since they were fourteen, that can feel like the best part. Here is what is happening, and whether it stays.",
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
        "So oil is not dirt, and you cannot wash the problem away. It is made in **glands under the surface**, and a stronger cleanser only strips what has already come out.",
      ],
    },
    {
      h: "What isotretinoin changes",
      body: [
        "It works at the source. The [US label](src:label) describes a **reduction in the size of the oil glands**, along with less oil coming out of them. The [British Association of Dermatologists](src:bad) adds that it cuts keratin, the outer layer of skin that can plug a pore.",
        "Less oil, fewer plugs, fewer bacteria, less inflammation. The American Academy of Dermatology calls it the only acne treatment that acts on **all four causes** at once, and that is why it works when others have not.",
      ],
    },
    {
      h: "The price: dryness",
      body: [
        {
          photo: "oil-dry",
          alt: "Dry cracked ground with one patch of moist earth in low sun",
          caption: "Lips go first. They had the least protection to begin with.",
        },
        "The glands do not know which oil you wanted to keep. The same change that clears acne brings [dry lips](/guides/accutane-dry-lips), dry skin, dry eyes and a dry nose. It follows the dose, so **more milligrams usually means more dryness**.",
        "It also means your old routine is now too harsh. Foaming cleansers, toners and acids made for oily skin will sting. Switch to a gentle cleanser and a plain moisturizer **before it starts to hurt**.",
      ],
    },
    {
      h: "Does the oil come back?",
      body: [
        "Usually, at least in part. The US label calls the decrease **temporary**, and says it depends on the dose and on how long you were treated. How much returns varies from person to person.",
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
      a: "Oil production drops sharply during treatment and tends to recover partly afterwards. The long-term result varies between people.",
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
  sources: ["dermnet", "review", "nhs", "label", "bad", "aadFaq"],
};

export default guide;
