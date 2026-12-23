import type { Guide } from "./types";

const guide: Guide = {
  slug: "ipledge-program",
  category: "Basics",
  published: "2026-12-24",
  updated: "2026-12-24",
  title: "iPLEDGE Rules: What Changed in November 2026",
  h1: "iPLEDGE explained, and what changed in November 2026",
  description:
    "The iPLEDGE rules for isotretinoin (Accutane) changed on November 15, 2026. See what is new for home pregnancy tests, missed pickups and monthly steps.",
  summary: "Home pregnancy tests, missed pickups, and what stays the same.",
  lede: "iPLEDGE is the safety program everyone in the United States must join to get isotretinoin. New rules took effect on November 15, 2026: home pregnancy tests can be allowed during treatment, and a missed pickup no longer means a waiting period.",
  sections: [
    {
      h: "What iPLEDGE is for",
      p: [
        "Isotretinoin can cause severe birth defects. The FDA requires iPLEDGE to keep the medicine away from pregnancy. Prescribers, pharmacies and patients all have to be enrolled before isotretinoin can be dispensed.",
        "It is a US program. Other countries run their own pregnancy prevention rules for the same medicine, often sold there as [Roaccutane or another brand](/guides/accutane-vs-roaccutane).",
      ],
    },
    {
      h: "What changed on November 15, 2026",
      table: {
        caption: "iPLEDGE changes in force since November 15, 2026, per the FDA",
        head: ["Topic", "Rule now"],
        rows: [
          [
            "Pregnancy tests before treatment",
            "Still done in a medical setting.",
          ],
          [
            "Pregnancy tests during and after treatment",
            "Can be done at home, if your prescriber permits it.",
          ],
          [
            "Missed 7-day pickup (can become pregnant)",
            "A repeat test can be done right away. There is no extra waiting period.",
          ],
          [
            "30-day pickup window (cannot become pregnant)",
            "Removed.",
          ],
          [
            "Monthly counseling record (cannot become pregnant)",
            "No longer required in the system. Counseling at enrollment stays.",
          ],
          [
            "Existing accounts",
            "Keep working. Enrolled patients do not need to enroll again.",
          ],
        ],
      },
      p: [
        "The FDA approved these changes on February 9, 2026. They were due in August and then moved to November. Many leaflets and websites still describe the older rules, so check the date on anything you read.",
      ],
    },
    {
      h: "What has not changed",
      ul: [
        "Isotretinoin must never be taken during pregnancy.",
        "Pregnancy testing continues every month for people who can become pregnant. Only the place it can happen has changed.",
        "If you can become pregnant, you still collect each prescription within 7 days of your pregnancy test.",
        "Do not donate blood during treatment or for [one month after your last dose](/guides/how-long-does-accutane-stay-in-your-system).",
      ],
    },
    {
      h: "Logging in and getting help",
      p: [
        "Patients sign in at ipledgeprogram.com. The FDA lists the iPLEDGE contact center as 866-495-0654. IsoLog is a separate app and is not connected to iPLEDGE, so it cannot sign you in or complete a monthly step for you.",
      ],
    },
    {
      h: "Fitting it into your month",
      p: [
        "Refills, tests and appointments all run on a monthly rhythm, and a late one can leave a gap in your doses. Put the test and the pickup in your calendar together. IsoLog covers the other half: it reminds you on dose days and keeps the record you bring to the [monthly check-up or blood test](/guides/accutane-blood-tests).",
      ],
    },
  ],
  faqs: [
    {
      q: "Can I take my iPLEDGE pregnancy test at home?",
      a: "During and after treatment, yes, if your prescriber permits it. That has been allowed since November 15, 2026. The tests before you start still have to be done in a medical setting.",
    },
    {
      q: "What happens if I miss my 7-day iPLEDGE window?",
      a: "Under the rules in force since November 15, 2026, you can repeat the pregnancy test right away, with no extra waiting period. Contact your prescriber to arrange it.",
    },
    {
      q: "Do men have to register with iPLEDGE?",
      a: "Yes. Every patient who gets isotretinoin in the United States must be enrolled. Patients who cannot become pregnant no longer have a 30-day pickup window or a monthly counseling record.",
    },
    {
      q: "Do I need to re-enroll after the 2026 changes?",
      a: "No. The FDA says enrolled patients can keep using their existing accounts.",
    },
  ],
  sources: ["fdaIpledge", "fdaIpledgeQa", "medline"],
};

export default guide;
