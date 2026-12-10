/**
 * El Mencho Stoneworks LA — single place to fill real business details.
 * Update these placeholders once; they flow through the site, schema, and CTAs.
 */
export const siteConfig = {
  businessName: "El Mencho Stoneworks LA",
  shortName: "Mencho Stone",
  tagline: "Luxury stone, installed by craftsmen.",
  owner: "Bossman Eddie",
  founderName: "Bossman Eddie",

  // Contact — keep phone in ONE place
  phoneDisplay: "(818) XXX-XXXX",
  phoneTel: "+1818XXXXXXX",
  phoneSms: "+1818XXXXXXX",
  email: "hello@elmenchostoneworks.example",

  // Address / license placeholders
  streetAddress: "[Street Address]",
  addressLocality: "Los Angeles",
  addressRegion: "CA",
  postalCode: "XXXXX",
  cslbLicense: "[CSLB License #]",
  yearsInBusiness: null as number | null,

  // Socials / reviews — leave empty until real
  googleRating: null as number | null,
  googleReviewCount: null as number | null,
  googleReviewsUrl: "",
  instagramUrl: "",
  yelpUrl: "",
  houzzUrl: "",

  // Form — swap endpoint when ready (Formspree / Web3Forms / Netlify Forms)
  formEndpoint: "",
  formDemoMode: true,

  // Site
  siteUrl: "https://el-mencho-stoneworks.example",
  locale: "en_US",
  serviceRegionLabel: "the San Fernando Valley, Los Angeles, and Beverly Hills",
} as const;

export type SiteConfig = typeof siteConfig;
