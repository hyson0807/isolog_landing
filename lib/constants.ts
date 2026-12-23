export const SITE_URL = "https://isolog.app";

// Studio site that publishes IsoLog. Linked from JSON-LD `sameAs` so search
// engines can tie this domain to the already-indexed publisher entity.
export const DEVELOPER_URL = "https://www.hyson.kr";

export const APP_STORE_URL = "https://apps.apple.com/app/id6756465278";
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.hyson.isoLog";

export const SUPPORT_EMAIL = "contact@hyson.kr";

// Reddit Ads pixel. Leave empty to disable tracking entirely.
// Get your Pixel ID from Reddit Ads Manager → Events Manager, then paste it here (e.g. "a2_xxxxxxxx").
export const REDDIT_PIXEL_ID = "a2_j5sessohjqiw";

// Store figures as shown on the public listings. They are typed in by hand:
// when they move, change them here and bump STORE_STATS_CHECKED. Page copy only:
// Google's review snippet rules say not to mark up ratings taken from other
// sites, so they stay out of the JSON-LD.
export const STORE_STATS_CHECKED = "2026-12-23";
export const STORE_STATS = {
  appStoreUS: { rating: "4.4", count: 14 },
  appStoreKR: { rating: "5.0", count: 4 },
  playDownloads: "500+",
} as const;

// Home <title>. Leads with the phrase the site already ranks for.
export const SITE_TITLE = "IsoLog: Accutane Tracker App for Isotretinoin Courses";

export const SITE_DESCRIPTION =
  "Free Accutane (isotretinoin) tracker app for iPhone and Android. Log each dose, get reminders, see your cumulative dose and keep a skin log.";

/** Play listing link that tells Play Console which page sent the install. */
export const playStoreUrl = (pathname: string) => {
  const campaign = pathname.split("/").filter(Boolean).at(-1) ?? "home";
  const utm = `utm_source=isolog.app&utm_medium=website&utm_campaign=${campaign}`;
  return `${PLAY_STORE_URL}&referrer=${encodeURIComponent(utm)}`;
};
