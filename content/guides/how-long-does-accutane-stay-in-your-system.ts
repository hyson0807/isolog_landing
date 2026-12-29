import type { Guide } from "./types";

const guide: Guide = {
  slug: "how-long-does-accutane-stay-in-your-system",
  category: "Basics",
  published: "2026-12-23",
  updated: "2026-12-29",
  title: "How Long Does Accutane Stay in Your System?",
  h1: "How long does Accutane stay in your system?",
  description:
    "Official precautions for isotretinoin (Accutane) run for one month after your last dose, and some skin treatments wait six months. What each rule covers.",
  summary: "The one-month and six-month rules after your last dose.",
  cover: {
    photo: "stay-cover",
    alt: "An hourglass almost run through on a stone windowsill",
    text: "After your last dose:\none month, six months",
  },
  takeaways: [
    "The drug is gone within about two weeks. The safety rules last longer, on purpose.",
    "One month after your last dose: pregnancy, blood donation and breastfeeding.",
    "Six months after your last dose: waxing, dermabrasion and laser skin treatments.",
  ],
  intro: [
    "You take the last capsule and start counting. When can you donate blood, get a wax, try for a baby? There are **two answers to this question**: how long the drug is in your blood, and how long the rules last. The second one is what you should plan around.",
  ],
  sections: [
    {
      h: "How long is it in your blood?",
      body: [
        "**Up to about two weeks.** The [UK label](src:ukLabel) says that is how long it takes to get back to the small amount your body makes naturally. Most of it goes sooner. The [US label](src:label) gives an average half-life of about 21 hours, which means half of what is left disappears roughly every day.",
        "Do not use that figure to shorten anything below. The official waiting times are set **well beyond it** because the harm to a pregnancy is so serious.",
      ],
    },
    {
      h: "What waits one month",
      body: [
        {
          photo: "stay-donate",
          alt: "An empty blood donation chair by a large window",
          caption: "Donated blood could reach someone who is pregnant. That is the reason for the month.",
        },
        {
          ul: [
            "**Contraception.** The NHS says to keep using it for at least 1 month after you stop. US rules require two forms of birth control for 1 month after treatment.",
            "**Pregnancy testing.** In the US, a final test follows 30 days after the last dose. Your prescriber can let you do it at home under the [current iPLEDGE rules](/guides/ipledge-program).",
            "**Blood donation.** Wait 1 month.",
            "**Breastfeeding.** [MedlinePlus](src:medline) says not to breastfeed while taking isotretinoin or for 1 month after stopping.",
          ],
        },
      ],
    },
    {
      h: "What waits six months",
      body: [
        {
          photo: "stay-six",
          alt: "A quiet treatment room with a made-up bed and folded towels",
        },
        "MedlinePlus says to avoid waxing, laser skin treatments and dermabrasion for **6 months after your treatment**, because of the risk of scarring. DermNet adds elective eye surgery, so mention isotretinoin if you are planning laser eye surgery. The British Association of Dermatologists includes **tattoos and piercings**, for up to 6 months.",
        "For some treatments that wait may be longer than it needs to be. A [2017 expert review](src:procedures) found too little evidence to justify delaying **laser hair removal, superficial peels and fractional lasers**. It still advised against mechanical dermabrasion and fully ablative laser, the kind that removes the whole surface of the skin.",
        "So for acne scars, do not book on your own and do not assume you must wait. Ask your dermatologist about the exact treatment. Labels have not changed, and some clinics will keep to six months or longer.",
      ],
    },
    {
      h: "Looking after your skin once you stop",
      body: [
        "A [hospital leaflet](src:bathAfter) for people who have finished treatment suggests this order.",
        {
          table: {
            caption: "After the last dose, from Royal United Hospitals Bath (UK)",
            head: ["When", "What to do"],
            rows: [
              ["First weeks", "Keep it simple: gentle cleanser, light moisturizer, daily sunscreen."],
              ["First 4 weeks", "Take extra care in the sun. You still burn more easily."],
              [
                "After that",
                "If skin turns oily or a spot appears, active ingredients such as salicylic acid can come back.",
              ],
              [
                "From about 1 month",
                "If your doctor suggests a maintenance cream such as adapalene, this is a good time to start.",
              ],
            ],
          },
        },
        "You may not need a maintenance cream at all. [UK guidelines](src:nice) say it is **not always necessary**, and to consider it for people whose acne keeps coming back.",
      ],
    },
    {
      h: "Getting pregnant after Accutane",
      body: [
        "Wait at least one month after your last dose, and keep using contraception until then. The [British Association of Dermatologists](src:bad) says that after that month, pregnancy carries **no additional risk to the baby**, and that there is no evidence isotretinoin affects fertility.",
        "If you think you may be pregnant during treatment or in the month after it, **stop taking isotretinoin** and contact your prescriber straight away.",
      ],
    },
    {
      h: "How long do side effects last?",
      body: [
        "[Dryness](/guides/accutane-dry-lips) and redness generally fade over the first 1 to 2 weeks, and sometimes take a little longer. MedlinePlus notes that dry eyes that make contact lenses uncomfortable, and changes in night vision, can continue after treatment stops. If something is **still there after a month or two**, tell your prescriber. Here is [what can last](/guides/accutane-long-term-side-effects).",
        "The improvement continues too. Acne can **go on clearing for up to 8 weeks** after the last capsule, which is one reason dermatologists wait before deciding on a second course.",
      ],
    },
  ],
  next: "accutane-long-term-side-effects",
  app: {
    h: "Every rule here counts from one date",
    text: "Six months from now you will not remember whether you finished on the 3rd or the 13th. IsoLog keeps the **date of every check-in**, including the last one.",
    screen: "calendar",
  },
  faqs: [
    {
      q: "How long after Accutane can I get pregnant?",
      a: "At least 1 month after your last dose, with contraception until then. The British Association of Dermatologists says pregnancy after that month carries no additional risk to the baby. Confirm the timing with your prescriber.",
    },
    {
      q: "Do men need to wait after Accutane before trying for a baby?",
      a: "DermNet says no contraceptive precautions are necessary for men, and that isotretinoin has no effect on sperm. Tell your prescriber if your partner is pregnant or planning to be.",
    },
    {
      q: "How long after Accutane can I donate blood?",
      a: "Wait 1 month after your treatment ends before donating blood.",
    },
    {
      q: "How long after Accutane can I wax or have laser treatment?",
      a: "MedlinePlus advises waiting 6 months after treatment for waxing, laser skin treatments and dermabrasion. A 2017 expert review found little evidence for delaying laser hair removal, so ask your dermatologist about your own case.",
    },
  ],
  sources: ["medline", "label", "ukLabel", "nhs", "bathAfter", "nice", "procedures", "aadFaq", "fdaIpledge", "bad", "dermnet"],
};

export default guide;
