import type { Guide } from "./types";

const guide: Guide = {
  slug: "accutane-and-alcohol",
  category: "Daily life",
  published: "2026-12-23",
  updated: "2026-12-29",
  title: "Can You Drink Alcohol on Accutane?",
  h1: "Can you drink alcohol on Accutane?",
  description:
    "Isotretinoin (Accutane) and alcohol are both handled by the liver. What official guidance says about drinking during treatment, and how to plan for an event.",
  summary: "What official guidance says about drinking during treatment.",
  cover: {
    photo: "alcohol-cover",
    alt: "A hand resting on a glass of sparkling water with lime at a dinner table with wine glasses",
    text: "Can you drink\non Accutane?",
  },
  takeaways: [
    "The NHS says it is best not to drink alcohol while taking isotretinoin.",
    "Alcohol and isotretinoin both affect the liver, and both can push up the blood fats your prescriber is watching.",
    "Drinking can also distort a blood test. The US label asks for at least 36 hours without alcohol first.",
  ],
  intro: [
    "A course lasts months, so sooner or later there is a birthday, a wedding or a Friday. The leaflet says to be careful, and a friend says they drank the whole way through. **The safest answer is not to drink.** Not every official source is that strict, though, and it helps to know why they care.",
  ],
  sections: [
    {
      h: "How strict is the advice?",
      body: [
        "It runs from “best not to” to “keep it low.” **Nobody says it does not matter.**",
        {
          table: {
            caption: "Official and professional advice on alcohol during isotretinoin treatment",
            head: ["Source", "What it says"],
            rows: [
              ["NHS (UK)", "Best not to drink. It could cause liver problems."],
              [
                "British Association of Dermatologists",
                "Do not drink much, and never more than 14 UK units a week.",
              ],
              ["DermNet", "Drink minimal alcohol."],
              [
                "MedlinePlus (US)",
                "Tell your doctor if you drink, or have ever drunk, large amounts.",
              ],
            ],
          },
        },
        "Fourteen UK units is about [6 pints of beer or 10 small glasses of weak wine](src:nhsUnits), spread over **a whole week**. It is an upper limit for healthy adults, not a target for someone on isotretinoin.",
        "If your **blood results** are already raised, expect your own prescriber to be stricter than any of these.",
      ],
    },
    {
      h: "If you already had a drink",
      body: [
        "Do not panic. None of the sources above treats a single drink as an emergency.",
        {
          ul: [
            "**Take your next dose as usual**, with food, unless your prescriber has told you otherwise.",
            "**Write down the date and roughly how much.** It helps your prescriber read your next blood test.",
            "**Stop taking isotretinoin and call your doctor right away** if you get severe stomach pain, vomiting, dark urine, or yellow skin or eyes. Those can be signs of a problem with the liver or pancreas.",
          ],
        },
        "If you find it hard to stop at one, or you drink most days, tell your prescriber. They are not there to judge. It changes how closely they need to watch your blood tests.",
      ],
    },
    {
      h: "Why the two do not mix well",
      body: [
        {
          photo: "alcohol-liver",
          alt: "A rack of plain capped sample tubes on a clean lab bench",
          caption: "Raised liver enzymes and blood fats usually have no symptoms. They show up here first.",
        },
        "Both can push the same numbers up. On isotretinoin alone, about **one in four** people have a marked rise in triglycerides, a type of blood fat, and [about one in seven](src:label) have raised liver enzymes. Alcohol can raise both as well.",
        "You would not feel any of that, which is why you have [blood tests](/guides/accutane-blood-tests). It is also why it pays to be honest about what you drink. If your prescriber sees a high result and does not know about the weekend, they may **change your dose for the wrong reason**.",
      ],
    },
    {
      h: "If you have a blood test coming up",
      body: [
        "Leave **at least 36 hours** [between your last drink and the test](src:label). A few drinks on Saturday night can still show up in Monday morning's numbers.",
        "If you did drink, say so when you book or when the blood is taken. It is **easier to move a test** than to explain a strange result.",
      ],
    },
    {
      h: "If there is an event you care about",
      body: [
        {
          photo: "alcohol-event",
          alt: "A pitcher of lemon water and clean glasses on a wedding table at dusk",
        },
        "Ask your prescriber **before the event**, with your latest results in hand, what is reasonable for you. “There is a wedding on the 14th” is an easier question to answer than “can I drink?”",
        {
          ul: [
            "Do not [skip doses](/guides/missed-accutane-dose) to make room for drinking unless they have told you to.",
            "Keep a drink in your hand. A soda with lime gets no questions.",
            "Plan the trip home. Isotretinoin can weaken your **night vision** even if you have not had a drink.",
          ],
        },
      ],
    },
  ],
  next: "accutane-blood-tests",
  app: {
    h: "Put the event on the calendar first",
    text: "In IsoLog you can add a **drinking plan** next to your dose days. The app flags the doses in the four days before and after it, so you see the clash early enough to ask your prescriber about it.",
    screen: "calendar",
  },
  faqs: [
    {
      q: "Can I have one drink on Accutane?",
      a: "The NHS says it is best not to drink at all. Other sources, such as DermNet and the British Association of Dermatologists, say to keep it minimal. Ask your prescriber, who can see your blood results.",
    },
    {
      q: "How long after Accutane can I drink?",
      a: "There is no single official waiting period for alcohol. Ask your prescriber, especially if your blood tests were raised during treatment.",
    },
  ],
  sources: ["nhs", "bad", "dermnet", "medline", "label", "nhsUnits"],
};

export default guide;
