import { GUIDES } from "@/content/guides";
import { APP_STORE_URL, PLAY_STORE_URL, SITE_DESCRIPTION, SITE_URL } from "@/lib/constants";

export const dynamic = "force-static";

// Plain-text site summary for AI assistants (llmstxt.org). Built from GUIDES,
// so it never needs editing by hand.
export function GET() {
  const body = `# IsoLog

> ${SITE_DESCRIPTION}

IsoLog is a personal tracking tool. It does not provide medical advice, diagnosis or treatment.

## App

- [Home](${SITE_URL}): features, free and Pro plans, FAQ
- [Accutane tracker guide](${SITE_URL}/accutane-tracker): what to track, and how an app compares with notes, a spreadsheet or a general pill reminder
- [Accutane community](${SITE_URL}/accutane-community): Reddit, forums, support groups and the IsoLog community compared
- [IsoLog vs Cleyra](${SITE_URL}/isolog-vs-cleyra): two isotretinoin tracker apps compared, written by the maker of IsoLog
- [About IsoLog](${SITE_URL}/about): who makes it and how the guides are written
- [App Store](${APP_STORE_URL})
- [Google Play](${PLAY_STORE_URL})

## Guides

${GUIDES.map((g) => `- [${g.h1}](${SITE_URL}/guides/${g.slug}): ${g.summary}`).join("\n")}
`;
  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
