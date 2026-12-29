import type { Guide } from "./types";

const guide: Guide = {
  slug: "what-to-avoid-on-accutane",
  category: "Daily life",
  published: "2026-12-23",
  updated: "2026-12-29",
  title: "What to Avoid While Taking Accutane",
  h1: "What to avoid while taking Accutane",
  description:
    "A checklist of what to avoid on isotretinoin (Accutane): pregnancy, vitamin A, certain antibiotics, waxing and laser, sunbeds, blood donation and more.",
  summary: "A sourced checklist, from vitamin A to waxing to blood donation.",
  cover: {
    photo: "avoid-cover",
    alt: "A hand taking a plain bottle out of a half open bathroom cabinet",
    text: "What to put away\nbefore you start",
  },
  takeaways: [
    "Pregnancy is the absolute one. Isotretinoin can cause severe birth defects.",
    "Put away vitamin A supplements, acne creams and exfoliants, and check any antibiotic first.",
    "Waxing, laser skin treatments and dermabrasion wait until 6 months after your last dose.",
  ],
  intro: [
    "Most of the rules around isotretinoin are about things already **in your bathroom cabinet or your calendar**: a multivitamin, a scrub, a waxing appointment, a beach trip. This is the list official patient information agrees on, with the reason for each. Your own leaflet and prescriber come first.",
  ],
  sections: [
    {
      h: "The one that matters most",
      body: [
        "Isotretinoin **must not be taken during pregnancy**. It carries a high risk of pregnancy loss and serious birth defects. That is why people who can become pregnant are placed on a prevention program, such as [iPLEDGE](/guides/ipledge-program) in the United States, with regular tests and contraception.",
        "Two related points catch people out. The progestin-only **minipill** is not suitable, because [MedlinePlus](src:medline) says isotretinoin interferes with it. And **St. John's wort** can make hormonal birth control less reliable.",
      ],
    },
    {
      h: "Medicines and supplements",
      body: [
        {
          photo: "avoid-vitamins",
          alt: "Vitamin tablets spilling from a plain glass bottle beside an orange and a carrot",
          caption: "Carrots are fine. DermNet says beta-carotene is allowed. It is vitamin A in pills that adds up.",
        },
        {
          ul: [
            "**Vitamin A supplements**, and multivitamins that contain vitamin A. Isotretinoin is related to vitamin A, so the side effects add up.",
            "**Tetracycline antibiotics**, including doxycycline, minocycline and lymecycline. Together they can raise the pressure around the brain. Tell any doctor who offers you an antibiotic that you take isotretinoin.",
            "**Some blood thinners.** The [NHS](src:nhs) lists enoxaparin and dalteparin, and DermNet says warfarin needs careful monitoring.",
            "**Other acne treatments**, unless your prescriber has told you to use them.",
          ],
        },
      ],
    },
    {
      h: "Things that touch your skin",
      body: [
        "Skin on isotretinoin is fragile and heals more slowly. A treatment it shrugged off last year **can leave a scar** now.",
        {
          table: {
            caption: "What to stop, and what to do instead",
            head: ["Avoid", "Why", "Instead"],
            rows: [
              ["Waxing", "It can leave permanent scars.", "Shave."],
              [
                "Dermabrasion, peels and laser skin treatments",
                "Higher risk of scarring.",
                "Wait 6 months after treatment, then ask.",
              ],
              [
                "Tattoos and piercings",
                "Scarring and irritation.",
                "Wait up to 6 months after treatment.",
              ],
              [
                "Salicylic acid, benzoyl peroxide, retinol, scrubs",
                "They irritate skin that is already dry.",
                "A gentle cleanser and a plain moisturizer.",
              ],
              ["Sunbeds and long sun exposure", "You burn faster.", "Shade, a hat and SPF 30 or higher."],
            ],
          },
        },
        "The waiting times come from [MedlinePlus](src:medline) and the [British Association of Dermatologists](src:bad). For what to use on your skin in the meantime, see [what helps with dryness](/guides/accutane-dry-lips).",
      ],
    },
    {
      h: "Everyday life",
      body: [
        {
          photo: "avoid-sun",
          alt: "A straw hat, sunglasses and sunscreen on a towel in the shade of a tree",
        },
        {
          ul: [
            "**Donating blood**, during treatment and for [1 month after](/guides/how-long-does-accutane-stay-in-your-system). It could reach someone who is pregnant.",
            "**Sharing your capsules** with anyone, even a friend with the same acne.",
            "[Alcohol](/guides/accutane-and-alcohol): the NHS says it is best not to drink.",
            "**Very intense exercise.** The NHS warns it can cause severe joint and muscle pain, or kidney failure. Moderate exercise is a different matter. Ask about your sport.",
            "**Night driving** if your vision in the dark has changed.",
          ],
        },
        "One small surprise: the bathroom cabinet is the wrong place for the capsules themselves. MedlinePlus says to store them **away from heat and moisture**.",
      ],
    },
    {
      h: "When to call instead of looking it up",
      body: [
        "Contact your prescriber straight away about changes in **mood, thoughts or behavior, severe headache, vision problems, or severe stomach pain**. The [side effects guide](/guides/accutane-side-effects) lists the other symptoms that mean stop and get help.",
      ],
    },
  ],
  next: "accutane-dry-lips",
  app: {
    h: "The dates are the hard part",
    text: "One month for blood donation, six for waxing, and both count from your **last dose**. IsoLog keeps the date of every check-in, including the final one, and lets you mark drinking plans on the same calendar.",
    screen: "calendar",
  },
  faqs: [
    {
      q: "Can I take vitamin A on Accutane?",
      a: "No. Both the NHS and MedlinePlus list vitamin A supplements among the products that do not mix with isotretinoin.",
    },
    {
      q: "Can I wax or get laser treatment on Accutane?",
      a: "Official patient information says to avoid waxing, laser skin treatments and dermabrasion during treatment, and MedlinePlus says for 6 months afterwards.",
    },
    {
      q: "Can I donate blood on isotretinoin?",
      a: "No. Do not donate blood while taking it or for 1 month after your treatment ends.",
    },
  ],
  sources: ["nhs", "medline", "aad", "bad", "dermnet"],
};

export default guide;
