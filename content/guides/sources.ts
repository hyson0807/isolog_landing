// Reference pages the guides cite. Add a source here once, then use its key
// in any guide. Only official health services, professional bodies and
// peer-reviewed papers belong in this list.
export const SOURCES = {
  nhs: {
    label: "NHS: Isotretinoin capsules",
    url: "https://www.nhs.uk/medicines/isotretinoin-capsules/",
  },
  nhsSide: {
    label: "NHS: Side effects of isotretinoin capsules",
    url: "https://www.nhs.uk/medicines/isotretinoin-capsules/side-effects-of-isotretinoin-capsules/",
  },
  fdaIpledge: {
    label: "US Food and Drug Administration: iPLEDGE REMS",
    url: "https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/ipledge-risk-evaluation-and-mitigation-strategy-rems",
  },
  fdaIpledgeQa: {
    label: "US Food and Drug Administration: Questions and answers on the iPLEDGE REMS",
    url: "https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/questions-and-answers-ipledge-rems",
  },
  fdaIpledgeApproval: {
    label: "US Food and Drug Administration: FDA approves iPLEDGE REMS modification (February 2026)",
    url: "https://content.govdelivery.com/accounts/USFDA/bulletins/4092fcb",
  },
  aadIpledge: {
    label: "American Academy of Dermatology: FDA implements iPLEDGE recommendations",
    url: "https://www.aad.org/news/fda-implements-ipledge-recommedations",
  },
  medline: {
    label: "MedlinePlus (US National Library of Medicine): Isotretinoin",
    url: "https://medlineplus.gov/druginfo/meds/a681043.html",
  },
  aad: {
    label: "American Academy of Dermatology: Isotretinoin overview",
    url: "https://www.aad.org/public/diseases/acne/derm-treat/isotretinoin",
  },
  aadFaq: {
    label: "American Academy of Dermatology: Isotretinoin FAQs",
    url: "https://www.aad.org/public/diseases/acne/derm-treat/isotretinoin/faqs",
  },
  aadSkin: {
    label:
      "American Academy of Dermatology: Isotretinoin safety, side effects and skin care",
    url: "https://www.aad.org/public/diseases/acne/derm-treat/isotretinoin/side-effects",
  },
  aadSafety: {
    label: "American Academy of Dermatology: Isotretinoin patient safety",
    url: "https://www.aad.org/public/diseases/acne/derm-treat/isotretinoin/safety",
  },
  review: {
    label:
      "Layton A. et al., The use of isotretinoin in the treatment of acne vulgaris (J Clin Aesthet Dermatol, via PubMed Central)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3970835/",
  },
  consensus: {
    label:
      "Expert consensus on the rational approach to isotretinoin usage: ERAISE ACNE recommendations (via PubMed Central)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13237421/",
  },
  berkshire: {
    label:
      "Royal Berkshire NHS Foundation Trust: Taking care of your skin during isotretinoin treatment (PDF)",
    url: "https://www.royalberkshire.nhs.uk/media/ft1pzcp5/skincare-routine-while-on-isotretinoin_may24.pdf",
  },
  dermnet: {
    label: "DermNet: Isotretinoin",
    url: "https://dermnetnz.org/topics/isotretinoin",
  },
} as const;

export type SourceKey = keyof typeof SOURCES;

