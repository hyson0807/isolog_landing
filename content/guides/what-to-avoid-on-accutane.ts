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
    "Never take isotretinoin during pregnancy. It can cause severe birth defects.",
    "Put away vitamin A supplements, acne creams and exfoliants, and check any antibiotic first.",
    "Waxing, laser skin treatments and dermabrasion wait until 6 months after your last dose.",
  ],
  intro: [
    "Most of the rules around isotretinoin are about things already **in your bathroom cabinet or your calendar**: a multivitamin, a scrub, a waxing appointment, a beach trip. Most have an easy substitute. If your own leaflet or prescriber says something different, follow them.",
  ],
  sections: [
    {
      h: "Pregnancy",
      body: [
        "This is the rule with no exceptions. Isotretinoin **must not be taken during pregnancy**, because it carries a high risk of pregnancy loss and serious birth defects. If you can become pregnant, you will need regular tests and contraception through a program such as [iPLEDGE](/guides/ipledge-program) in the United States.",
        "Two details are easy to miss. The **minipill**, a birth control pill with progestin only, [is not reliable enough](src:medline) with isotretinoin. And **St. John's wort**, a herbal remedy for low mood, can make hormonal birth control less reliable.",
      ],
    },
    {
      h: "Medicines and supplements",
      body: [
        {
          photo: "avoid-vitamins",
          alt: "Vitamin tablets spilling from a plain glass bottle beside an orange and a carrot",
          caption: "Carrots are fine. The problem is ready-made vitamin A in pills.",
        },
        {
          ul: [
            "**Vitamin A supplements**, and multivitamins that contain vitamin A. Isotretinoin is related to vitamin A, so the side effects add up. Check the label for vitamin A, retinol, retinyl palmitate or retinyl acetate.",
            "**Tetracycline antibiotics**, including doxycycline, minocycline and lymecycline. Together they can raise the pressure around the brain. Tell any doctor who offers you an antibiotic that you take isotretinoin.",
            "**Some blood thinners**, including [enoxaparin and dalteparin](src:nhs). Warfarin needs closer monitoring.",
            "**Other acne treatments**, unless your prescriber has told you to use them.",
          ],
        },
        "**Common painkillers are usually fine.** You can take [acetaminophen (paracetamol) or ibuprofen](src:bad) for aches and mild headaches. For anything else new, including herbal products, ask a pharmacist and say you take isotretinoin.",
      ],
    },
    {
      h: "Skin treatments and products",
      body: [
        "Skin on isotretinoin is fragile and can heal more slowly. A treatment that was fine last year **can leave a scar** now.",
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
        "The six-month wait is the [standard advice](src:medline), and for some treatments it may be stricter than it needs to be. An [expert review](src:procedures) found too little evidence for delaying laser hair removal and some lighter treatments. **Ask your dermatologist** before you book or cancel anything.",
        "For what you can use on your skin in the meantime, see [what helps with dryness](/guides/accutane-dry-lips).",
      ],
    },
    {
      h: "Exercise, alcohol, driving and the rest",
      body: [
        {
          photo: "avoid-sun",
          alt: "A straw hat, sunglasses and sunscreen on a towel in the shade of a tree",
        },
        {
          ul: [
            "**Donating blood**, during treatment and for [1 month after](/guides/how-long-does-accutane-stay-in-your-system). It could reach someone who is pregnant.",
            "**Sharing your capsules** with anyone, even a friend with the same acne.",
            "**Alcohol.** It is best not to drink, and there is [more to know if you do](/guides/accutane-and-alcohol).",
            "**Very intense exercise.** It can cause [severe joint and muscle pain, or kidney failure](src:nhs). Moderate exercise is usually fine. If you train hard, ask about your sport.",
            "**Night driving**, until you know whether your vision in the dark has changed. It can happen suddenly.",
            "**Starting contact lenses** for the first time. Elective eye surgery waits until [6 months after treatment](src:dermnet).",
          ],
        },
        "Do not keep the capsules in the bathroom, either. They need to stay **away from heat and moisture**.",
      ],
    },
    {
      h: "When to call your prescriber",
      body: [
        "Contact your prescriber right away about changes in **mood, thoughts or behavior, severe headache, vision problems, or severe stomach pain**. The [side effects guide](/guides/accutane-side-effects) lists the other symptoms that mean stop and get help.",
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
      q: "Can I wax or get laser treatment on Accutane?",
      a: "Official patient information says to avoid waxing, laser skin treatments and dermabrasion during treatment, and MedlinePlus says for 6 months afterwards.",
    },
    {
      q: "Can I take ibuprofen or Tylenol on Accutane?",
      a: "The British Association of Dermatologists says paracetamol (acetaminophen, the ingredient in Tylenol) or anti-inflammatories such as ibuprofen may be taken for aches or headaches. A bad headache, or one with blurred vision or vomiting, means stop isotretinoin and call your doctor.",
    },
    {
      q: "Can I work out on Accutane?",
      a: "Moderate exercise is usually fine. The NHS warns against too much intense exercise, and the US label asks you to tell your doctor if you plan hard physical activity. Muscle weakness means stop isotretinoin and call right away.",
    },
  ],
  sources: ["nhs", "medline", "label", "aad", "bad", "dermnet", "procedures"],
};

export default guide;
