export type FaqItem = {
  q: string;
  /** Plain text: it is shown on the page and emitted as FAQPage schema. */
  a: string;
  link?: { href: string; label: string };
  /** Also shown on the home page. Keep it to the few that decide a download. */
  home?: true;
};

// Questions about the app. Questions about the medicine belong in a guide
// (content/guides), and /faq only links to those. Every answer here must match
// the app, the privacy policy and the terms.
export const FAQ_GROUPS: { id: string; h: string; items: FaqItem[] }[] = [
  {
    id: "using-isolog",
    h: "Using IsoLog",
    items: [
      {
        q: "Does it work with low-dose or every-other-day schedules?",
        a: "Yes. You can take it twice a day, daily, every other day, every third day or weekly, among others, with doses from 5 mg to 50 mg. You can change either at any point in your course. Your total follows the doses you actually logged.",
        home: true,
      },
      {
        q: "I am already halfway through my course. Can I still start?",
        a: "Yes. Tell IsoLog when you started, your usual dose and your schedule, and it can fill in the past days for you. The total it gives you is an estimate, because it assumes you did not miss any. You can correct single days on the calendar.",
        home: true,
      },
      {
        q: "Does it work with my brand of isotretinoin?",
        a: "Yes. Accutane, Roaccutane, Claravis, Absorica, Isotinon and generics all contain isotretinoin. You log milligrams, so the name on the box does not matter.",
        link: { href: "/guides/accutane-vs-roaccutane", label: "What the brand names mean" },
      },
      {
        q: "What reminders will I get?",
        a: "One a day at most, at the time you choose. If you have already logged that day, you will not get one. On days without a dose you can get a skin check-in at the same time, or turn that off.",
      },
      {
        q: "What is Iso?",
        a: "Iso is an AI assistant inside the app. It answers questions about isotretinoin and skin care, and it can look at a summary of your own records if you agree to share it. It is in beta and can make mistakes. It is not a doctor, and it does not diagnose or set your dose.",
      },
      {
        q: "Do I need an account to use the community?",
        a: "No. You can read everything without one, and post as a guest under a name such as user12345. Posts can be translated between English, Korean, German and Chinese.",
        link: { href: "/accutane-community", label: "How it compares with Reddit and forums" },
      },
    ],
  },
  {
    id: "price-and-pro",
    h: "Price and Pro",
    items: [
      {
        q: "Is IsoLog free?",
        a: "Yes. Check-ins, reminders, the calendar, your running total, the skin log, drinking alerts and the community are free for your whole course. The free version shows ads. IsoLog Pro is optional.",
        home: true,
      },
      {
        q: "What does Pro add?",
        a: "Pro removes ads and adds dose and skin trend charts, backup and sync across devices, home screen widgets on iPhone, and 30 questions a day to Iso instead of 3. You can pay every 6 months or once for lifetime access.",
        link: { href: "/#pricing", label: "Compare Free and Pro" },
      },
      {
        q: "How do I cancel my subscription?",
        a: "Cancel in your App Store or Google Play account settings, at least 24 hours before it renews. You keep Pro until the end of the period you paid for. Deleting the app does not cancel the subscription.",
      },
      {
        q: "Can I get a refund?",
        a: "Apple and Google take the payment, so refund requests go to the store you bought from, and its policy applies.",
      },
      {
        q: "I paid for Pro, but the app does not show it. What now?",
        a: "Open the Pro screen and tap Restore Purchase while signed in to the same Apple or Google Play account you bought with. If you use an IsoLog account, sign in to that too. If it still does not work, email us.",
      },
    ],
  },
  {
    id: "records-and-privacy",
    h: "Your records and privacy",
    items: [
      {
        q: "Who can see my records?",
        a: "Nobody in the community can. Your dose and skin records stay on your phone unless you turn on something that needs them elsewhere: Pro backup, which stores them on our servers, or Iso, which sends a summary with each question. We never sell them or share them for advertising.",
        link: { href: "/privacy", label: "Read the privacy policy" },
        home: true,
      },
      {
        q: "What happens to my records if I change phones?",
        a: "With Pro, sign in with Google or Apple on the old phone and let it sync, then sign in on the new one. Your records and Pro come with you. Without Pro, IsoLog does not back them up, and deleting the app deletes what is stored in it.",
      },
      {
        q: "How do I delete my account and data?",
        a: "Go to Settings, then Account, then Delete Account. It happens immediately and cannot be undone. If you no longer have the app, email us and we will do it for you.",
        link: { href: "/delete-account", label: "What gets deleted" },
      },
    ],
  },
];

export const HOME_FAQ = FAQ_GROUPS.flatMap((g) => g.items).filter((i) => i.home);

/** Medicine questions people bring to an FAQ, and the guide that answers each. */
export const GUIDE_QUESTIONS: { q: string; slug: string }[] = [
  { q: "Can I drink alcohol on Accutane?", slug: "accutane-and-alcohol" },
  { q: "I missed a dose. What should I do?", slug: "missed-accutane-dose" },
  { q: "What is a cumulative dose, and what is mine?", slug: "accutane-cumulative-dose-calculator" },
  { q: "Which side effects are normal?", slug: "accutane-side-effects" },
  { q: "How long until it works?", slug: "how-long-does-accutane-take-to-work" },
];
