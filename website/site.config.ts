/**
 * Valley's Best Marble — single place to fill real business details.
 * Update these placeholders once; they flow through the site, schema, and CTAs.
 */
export const siteConfig = {
  businessName: "Valley's Best Marble",
  shortName: "Valley's Best",
  legalName: "Valley's Best Marble",
  domain: "valleysbestmarble.com",
  tagline: "Luxury stone, installed by craftsmen.",
  owner: "Bossman Eddie",
  founderName: "Bossman Eddie",

  // Contact — keep phone in ONE place
  phoneDisplay: "(818) XXX-XXXX",
  phoneTel: "+1818XXXXXXX",
  phoneSms: "+1818XXXXXXX",
  email: "hello@valleysbestmarble.com",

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
  siteUrl: "https://valleys-best-marble.apps.grok.bot",
  locale: "en_US",
  serviceRegionLabel: "the San Fernando Valley, Los Angeles, and Beverly Hills",
} as const;

export type SiteConfig = typeof siteConfig;
