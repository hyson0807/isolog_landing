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
    "Both affect the liver, and both can push up the blood fats your prescriber is watching.",
    "Drinking can also distort a blood test. The US label asks for at least 36 hours without alcohol first.",
  ],
  intro: [
    "A course lasts months, so sooner or later there is a birthday, a wedding or a Friday. The leaflet says to be careful, and a friend says they drank the whole way through. **The safest answer is not to drink.** Official sources differ on how strict to be, though, so here is what each one says, why it matters, and what to do if you already had a drink.",
  ],
  sections: [
    {
      h: "What the guidance says",
      body: [
        "Lined up side by side, the advice runs from “best not to” to “keep it low.” **Nobody says it does not matter.**",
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
        "Fourteen UK units is less than it sounds. The [NHS](src:nhsUnits) puts it at about **6 pints of average-strength beer or 10 small glasses of lower-strength wine** across a whole week. It is an upper limit for healthy adults, not a target for someone on isotretinoin.",
        "Your own prescriber can be stricter than any of these, and has a reason to be if your **blood results** are already raised.",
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
        "Isotretinoin puts some strain on the system by itself. In trials, about **one in four** people had a marked rise in triglycerides, a type of blood fat, and about 15% had raised liver enzymes, according to the [US label](src:label). Alcohol can raise the same numbers.",
        "You would not feel any of that. It is one of the reasons for [blood tests](/guides/accutane-blood-tests), and a reason to be honest about what you drink. If your prescriber sees a high result and does not know about the weekend, they may **change your dose for the wrong reason**.",
      ],
    },
    {
      h: "If you have a blood test coming up",
      body: [
        "This is the detail most people have not heard. The US label says blood fats should be measured fasting, and that **at least 36 hours** should pass after drinking alcohol. A few drinks on Saturday night can still be in Monday morning's numbers.",
        "If you did drink, say so when you book or when the blood is taken. It is **easier to move a test** than to explain a strange result.",
      ],
    },
    {
      h: "If you already had a drink",
      body: [
        "One drink is not a reason to panic. None of the sources above describes a single drink as an emergency.",
        {
          ul: [
            "**Take your next dose as usual**, with food, unless your prescriber has told you otherwise.",
            "**Write down the date and roughly how much.** It helps your prescriber read your next blood test.",
            "**Stop taking isotretinoin and call your doctor right away** if you get severe stomach pain, vomiting, dark urine, or yellow skin or eyes. Those can be signs of a problem with the liver or pancreas.",
          ],
        },
        "If you find it hard to stop at one, or you drink most days, tell your prescriber. They ask because it changes how closely they need to watch your blood tests.",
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
            "Decide what you will hold. A soda with lime gets no questions.",
            "Be careful about the trip home. Isotretinoin can reduce **night vision** by itself.",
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
      q: "Why is alcohol a problem with isotretinoin?",
      a: "Both are processed by the liver, and isotretinoin can raise liver enzymes and triglycerides. Alcohol adds to that load.",
    },
    {
      q: "How long after Accutane can I drink?",
      a: "There is no single official waiting period for alcohol. Ask your prescriber, especially if your blood tests were raised during treatment.",
    },
  ],
  sources: ["nhs", "bad", "dermnet", "medline", "label", "nhsUnits"],
};

export default guide;
