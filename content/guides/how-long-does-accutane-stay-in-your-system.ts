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
    "You take the last capsule and start counting. When can you donate blood, get a wax, try for a baby? The drug leaves your body quickly, but **the rules last longer than the drug does**, and the rules are what to plan around.",
  ],
  sections: [
    {
      h: "How long is it in your blood?",
      body: [
        "**Up to about two weeks.** That is how long it takes to get [back to the small amount](src:ukLabel) your body makes naturally. Most of it goes sooner, because roughly [half of what is left](src:label) disappears every day.",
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
            "**Contraception.** Keep using it for at least 1 month after you stop. In the US that means two forms of birth control.",
            "**Pregnancy testing.** In the US, a final test follows 30 days after the last dose. Your prescriber can let you do it at home under the [current iPLEDGE rules](/guides/ipledge-program).",
            "**Blood donation.** Wait 1 month.",
            "**Breastfeeding.** [Wait 1 month](src:medline).",
          ],
        },
      ],
    },
    {
      h: "When can you get pregnant after Accutane?",
      body: [
        "**One month after your last dose**, with contraception until then. After that month, pregnancy carries [no additional risk to the baby](src:bad), and there is no evidence that isotretinoin affects fertility.",
        "If you think you may be pregnant during treatment or in the month after it, **stop taking isotretinoin** and contact your prescriber right away.",
      ],
    },
    {
      h: "What waits six months",
      body: [
        {
          photo: "stay-six",
          alt: "A quiet treatment room with a made-up bed and folded towels",
        },
        "These wait because skin that was recently on isotretinoin **heals less predictably** and can scar more easily.",
        {
          ul: [
            "[Waxing, laser skin treatments and dermabrasion](src:medline).",
            "[Tattoos and piercings](src:bad).",
            "[Elective eye surgery](src:dermnet), so mention isotretinoin if you are planning laser eye surgery.",
          ],
        },
        "If you want treatment for **acne scars**, ask before you assume you have to wait. An [expert review](src:procedures) found too little evidence for delaying laser hair removal, light peels and some gentler lasers. It still advised against the aggressive kind that removes the whole surface of the skin. Leaflets have not changed, so many clinics will keep to six months.",
      ],
    },
    {
      h: "How long do side effects last?",
      body: [
        "[Dryness](/guides/accutane-dry-lips) and redness usually fade within 1 to 2 weeks, sometimes a little longer. A few effects, such as dry eyes and weaker night vision, [can take longer or last](/guides/accutane-long-term-side-effects). If something is **still there after a month or two**, tell your prescriber.",
        "The good part continues too. Acne can **go on clearing for up to 8 weeks** after the last capsule.",
      ],
    },
    {
      h: "How to look after your skin once you stop",
      body: [
        "Do not go straight back to your old routine. Your skin is still dry and sensitive for a few weeks, so [bring things back slowly](src:bathAfter).",
        {
          table: {
            caption: "After the last dose, based on advice from a UK hospital",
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
        "A maintenance cream is [not always necessary](src:nice). It makes most sense if your acne **keeps coming back**.",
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
      q: "Do men need to wait after Accutane before trying for a baby?",
      a: "No waiting time is needed for men, according to DermNet, because isotretinoin has no effect on sperm. Tell your prescriber if your partner is pregnant or planning to be.",
    },
    {
      q: "How long after Accutane can I wax or have laser treatment?",
      a: "MedlinePlus advises waiting 6 months after treatment for waxing, laser skin treatments and dermabrasion. A 2017 expert review found little evidence for delaying laser hair removal, so ask your dermatologist about your own case.",
    },
  ],
  sources: ["medline", "label", "ukLabel", "nhs", "bathAfter", "nice", "procedures", "aadFaq", "fdaIpledge", "bad", "dermnet"],
};

export default guide;
