import type { Guide } from "./types";
import accutaneCumulativeDoseCalculator from "./accutane-cumulative-dose-calculator";
import accutaneDryLips from "./accutane-dry-lips";
import accutaneAndAlcohol from "./accutane-and-alcohol";
import missedAccutaneDose from "./missed-accutane-dose";
import accutaneSideEffects from "./accutane-side-effects";
import accutaneLongTermSideEffects from "./accutane-long-term-side-effects";
import accutanePurge from "./accutane-purge";
import accutaneVsRoaccutane from "./accutane-vs-roaccutane";
import howLongDoesAccutaneTakeToWork from "./how-long-does-accutane-take-to-work";
import isotretinoinForOilySkin from "./isotretinoin-for-oily-skin";
import accutaneBloodTests from "./accutane-blood-tests";
import howLongDoesAccutaneStayInYourSystem from "./how-long-does-accutane-stay-in-your-system";
import whatToAvoidOnAccutane from "./what-to-avoid-on-accutane";
import ipledgeProgram from "./ipledge-program";
import howToTrackAccutaneSideEffects from "./how-to-track-accutane-side-effects";
import lowDoseAccutane from "./low-dose-accutane";

export { CATEGORIES } from "./types";
export type { Block, Category, Guide } from "./types";
export { SOURCES } from "./sources";

// Every published guide. To publish a new one: add the file, import it above
// and list it here. The index page, sitemap, related links and structured data
// all read from this array.
export const GUIDES: Guide[] = [
  accutaneCumulativeDoseCalculator,
  ipledgeProgram,
  howToTrackAccutaneSideEffects,
  accutaneDryLips,
  accutaneAndAlcohol,
  missedAccutaneDose,
  accutaneSideEffects,
  accutanePurge,
  accutaneLongTermSideEffects,
  accutaneVsRoaccutane,
  howLongDoesAccutaneTakeToWork,
  isotretinoinForOilySkin,
  whatToAvoidOnAccutane,
  lowDoseAccutane,
  accutaneBloodTests,
  howLongDoesAccutaneStayInYourSystem,
];

export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);

/** Other guides to suggest under a guide: same category first, then the rest. */
export function relatedGuides(guide: Guide, count = 3): Guide[] {
  const others = GUIDES.filter((g) => g.slug !== guide.slug);
  return [
    ...others.filter((g) => g.category === guide.category),
    ...others.filter((g) => g.category !== guide.category),
  ].slice(0, count);
}

export const formatGuideDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
