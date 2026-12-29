import type { Guide } from "./types";

const guide: Guide = {
  slug: "accutane-dry-lips",
  category: "Side effects",
  published: "2026-12-23",
  updated: "2026-12-29",
  title: "Accutane Dry Lips: What Actually Helps",
  h1: "Accutane dry lips: what actually helps",
  description:
    "Dry, cracked lips are the most common isotretinoin (Accutane) side effect. What health services recommend for lips, skin, eyes and nose.",
  summary:
    "Lips, skin, eyes and nose: what health services recommend for dryness.",
  cover: {
    photo: "lips-cover",
    alt: "A fingertip taking ointment from a small tube in winter window light",
    text: "Dry lips:\nwhat actually helps",
  },
  takeaways: [
    "At full dose nearly everyone gets dry lips. It comes with how the medicine works.",
    "Plain petroleum jelly through the day and before bed is what dermatologists suggest. Skip anything that tingles.",
    "Put moisturizer on damp skin, and stop scrubs, acids and acne creams while you are on isotretinoin.",
  ],
  intro: [
    "By week two you own four lip balms and none of them work. The trouble is often what is in them. Isotretinoin turns down the oil your skin makes, which leaves lips unprotected, and a balm with mint or fragrance irritates them further. What helps is **plain, cheap and used often**.",
  ],
  sections: [
    {
      h: "Lips: plain, thick and often",
      body: [
        "Indoors, use **petroleum jelly** [through the day and again before bed](src:aadSkin). Outdoors, switch to a lip balm with SPF 30 or higher. Start before your lips crack, because protecting them is easier than healing them.",
        "Then check the balms you already own. Put away any that [contain these](src:berkshire):",
        {
          ul: [
            "Menthol, camphor or eucalyptus, which are what makes a balm tingle.",
            "Cinnamon, citrus, mint or peppermint flavoring.",
            "Fragrance.",
            "Salicylic acid.",
          ],
        },
        "If your lips are split or sore in spite of all this, **tell your prescriber**. A lower dose is one of the things that helps, and it is their call to make.",
      ],
    },
    {
      h: "A simple daily routine",
      body: [
        "Four products cover it: a gentle cleanser, a moisturizer, sunscreen and petroleum jelly. **How often** you use them matters more than which brand you buy.",
        {
          table: {
            caption: "What to do, and when",
            head: ["When", "What to do"],
            rows: [
              ["Morning", "Gentle cleanser, moisturizer on damp skin, sunscreen, lip balm with SPF."],
              ["During the day", "Petroleum jelly on lips, before they feel tight. Eye drops if you need them."],
              ["After washing hands", "A fragrance-free cream."],
              ["Evening", "Short, cool shower. Moisturizer on face and body within a few minutes."],
              ["Before bed", "A thick layer of petroleum jelly on lips."],
            ],
          },
        },
      ],
    },
    {
      h: "Skin: moisturize while it is damp",
      body: [
        {
          photo: "lips-moisturise",
          alt: "Hands pressing white cream onto a damp forearm beside a sink",
        },
        "Moisturizer works best **while your skin is still damp**, so put it on right after washing. Keep showers [short and cool, without soap](src:dermnet).",
        {
          ul: [
            "Look for **ceramides, glycerin or hyaluronic acid**, and for “non-comedogenic” on the label.",
            "Stop [exfoliating and anti-acne products](/guides/what-to-avoid-on-accutane): salicylic acid, benzoyl peroxide, retinol, glycolic and lactic acid, scrubs and toners.",
            "Use **sunscreen of at least SPF 30** and skip sunbeds. You can burn faster than you expect.",
          ],
        },
        "Dryness is the flip side of [less oil](/guides/isotretinoin-for-oily-skin), so expect it to follow your dose.",
      ],
    },
    {
      h: "Eyes and nose",
      body: [
        {
          photo: "lips-eyes",
          alt: "Eyeglasses, an eye drop bottle and a contact lens case on a bedside table",
        },
        "For dry eyes, use artificial tears or saline drops. Contact lenses may become uncomfortable, so keep a pair of glasses handy, and do not start lenses for the first time during treatment. If your eyes are **painful or constantly dry**, [stop isotretinoin and call your doctor](src:label).",
        "For a dry nose, use a moisturizing nasal spray, or dab a very small amount of petroleum jelly **just inside the nostril**. Buy it in a squeeze tube, because fingers carry germs into a tub. Treating dryness early can prevent nosebleeds.",
      ],
    },
    {
      h: "When dryness needs a doctor",
      body: [
        "Most dryness is uncomfortable and harmless. Call your prescriber if:",
        {
          ul: [
            "Lips stay split, bleed or swell after two weeks of regular ointment.",
            "Skin is weeping, crusted, or red and hot. Skin infections are a known side effect.",
            "Nosebleeds keep coming back or are hard to stop.",
            "Skin is blistering or peeling, or you have sores in your mouth or eyes. **Stop taking it and call right away.**",
          ],
        },
        "There is usually something they can do. **A lower dose** often helps, and inflamed patches can be treated with a prescription cream.",
      ],
    },
    {
      h: "When does it stop?",
      body: [
        "Dryness lasts as long as you take isotretinoin, and eases **within a few weeks** of the last dose. In between, it gets better and worse with your dose and with the weather. If you [log it next to each dose](/guides/how-to-track-accutane-side-effects), you can tell which one is to blame.",
      ],
    },
  ],
  next: "accutane-side-effects",
  app: {
    h: "Is it getting better or worse?",
    text: "It is hard to tell from one day to the next. In IsoLog you note **dryness when you check in** a dose and see it on a chart, so you and your dermatologist can see whether it follows the dose.",
    screen: "home",
  },
  faqs: [
    {
      q: "What lip balm is best on isotretinoin?",
      a: "Plain petroleum jelly or a fragrance-free ointment, used several times a day and before bed. Outdoors, use a lip balm with SPF 30 or higher. Avoid menthol, camphor and salicylic acid, which can irritate.",
    },
    {
      q: "Can I use acne creams while on Accutane?",
      a: "The NHS advises against skincare containing salicylic acid or benzoyl peroxide during treatment. Ask your prescriber before using any other acne product.",
    },
  ],
  sources: ["aadSkin", "berkshire", "dermnet", "nhs", "bad", "label"],
};

export default guide;
