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
    "The drug itself leaves in days. The safety rules last longer, on purpose.",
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
        "The [US label](src:label) gives isotretinoin an average half-life of about **21 hours**, and its main breakdown product about 24 hours. That means half is gone in roughly a day. As a rule of thumb, a medicine is nearly gone after five half-lives, so around **five days** for most people, and longer for some.",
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
        "MedlinePlus says to avoid waxing, laser skin treatments and dermabrasion for **6 months after your treatment**, because of the risk of scarring. DermNet adds elective eye surgery to the six-month list, so mention isotretinoin if you are planning laser eye surgery.",
        "The British Association of Dermatologists includes **tattoos and piercings**, for up to 6 months. If you are booking something for scars, ask your dermatologist first. Opinions differ on some gentler treatments, and yours knows your skin.",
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
      h: "How long do side effects hang around?",
      body: [
        "[Dryness](/guides/accutane-dry-lips) generally eases **within a few weeks**. MedlinePlus notes that some effects, such as dry eyes or changes in night vision, can continue after treatment stops. Here is [what can last](/guides/accutane-long-term-side-effects). Tell your prescriber about anything that lingers.",
        "The good effects linger too. Skin can **keep improving after the last capsule**, which is one reason dermatologists wait before deciding on a second course.",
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
      q: "How long after Accutane can I donate blood?",
      a: "Wait 1 month after your treatment ends before donating blood.",
    },
    {
      q: "How long after Accutane can I wax or have laser treatment?",
      a: "MedlinePlus advises waiting 6 months after treatment for waxing, laser skin treatments and dermabrasion.",
    },
  ],
  sources: ["medline", "nhs", "aadFaq", "fdaIpledge", "bad", "label", "dermnet"],
};

export default guide;
