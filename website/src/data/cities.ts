export type CityPage = {
  slug: string;
  name: string;
  region: string;
  title: string;
  description: string;
  intro: string;
  highlights: string[];
  localNote: string;
  faqs: { question: string; answer: string }[];
};

export const cities: CityPage[] = [
  {
    slug: "woodland-hills",
    name: "Woodland Hills",
    region: "San Fernando Valley",
    title: "Marble & Quartzite Countertops in Woodland Hills | El Mencho Stoneworks LA",
    description:
      "Luxury slab stone fabrication and installation for Woodland Hills kitchens, baths, and feature walls. Free estimates from El Mencho Stoneworks LA.",
    intro:
      "Woodland Hills homeowners and designers call on El Mencho Stoneworks LA for marble, quartzite, and quartz that feel tailored to spacious Valley kitchens and spa-like primary baths. From Ventura Boulevard remodels to hillside estates, we fabricate and install with the same care Bossman Eddie brings to every job.",
    highlights: [
      "Kitchen islands and full-height slab backsplashes for open-plan Valley homes",
      "Bookmatched feature walls for primary bathrooms",
      "Coordination with local designers and general contractors",
    ],
    localNote:
      "Many Woodland Hills projects pair a statement island with quiet perimeter counters—ask us how to balance drama and durability.",
    faqs: [
      {
        question: "Do you template kitchens in Woodland Hills?",
        answer:
          "Yes. After cabinets are set, we template on site, fabricate in our shop, and schedule install so your remodel stays on track.",
      },
      {
        question: "Can you work with my designer in the Valley?",
        answer:
          "Absolutely. We regularly collaborate with designers and architects on slab selection, edge profiles, and install sequencing.",
      },
    ],
  },
  {
    slug: "calabasas",
    name: "Calabasas",
    region: "West Valley / Las Virgenes",
    title: "Luxury Stone Fabrication in Calabasas | El Mencho Stoneworks LA",
    description:
      "Custom marble, quartzite, and stone installation for Calabasas homes—islands, fireplaces, and feature walls by El Mencho Stoneworks LA.",
    intro:
      "Calabasas residences often call for stone that holds its own next to architecture and views. El Mencho Stoneworks LA fabricates waterfall islands, fireplace surrounds, and bookmatched walls for hillside and gated-community homes throughout Calabasas.",
    highlights: [
      "Waterfall-edge islands matched to your slab selection",
      "Stone fireplace surrounds with mitered returns",
      "Outdoor kitchen counters as a secondary specialty",
    ],
    localNote:
      "For Calabasas outdoor kitchens, we’ll help you choose materials that stand up to sun and evening entertaining.",
    faqs: [
      {
        question: "Do you install stone fireplaces in Calabasas?",
        answer:
          "Yes—bookmatched and continuous-vein surrounds with precise miters are a core service.",
      },
      {
        question: "How far in advance should we book?",
        answer:
          "Lead times vary with slab availability and project complexity. Contact us early in the design phase so templating and install can be scheduled cleanly.",
      },
    ],
  },
  {
    slug: "hidden-hills",
    name: "Hidden Hills",
    region: "West Valley",
    title: "Custom Slab Stone for Hidden Hills Homes | El Mencho Stoneworks LA",
    description:
      "Discreet, high-end stone fabrication for Hidden Hills estates—marble feature walls, islands, and baths by El Mencho Stoneworks LA.",
    intro:
      "Hidden Hills projects demand discretion and finish quality. We fabricate and install luxury slab stone for estate kitchens, primary suites, and private bars—treating every home with the care Bossman Eddie expects on his own jobs.",
    highlights: [
      "Estate-scale kitchens and butler’s pantries",
      "Primary bath feature walls and floating vanities",
      "Custom wet bars and reception-style desks",
    ],
    localNote:
      "We coordinate access, protection, and sequencing carefully on gated and estate properties.",
    faqs: [
      {
        question: "Can you protect floors and millwork during install?",
        answer:
          "Yes. Site protection and careful handling are part of every install—especially on finished estates.",
      },
      {
        question: "Do you source rare slabs?",
        answer:
          "We help you select from yards and will work with slabs you or your designer have already reserved.",
      },
    ],
  },
  {
    slug: "bell-canyon",
    name: "Bell Canyon",
    region: "West Valley",
    title: "Marble Countertops & Feature Walls in Bell Canyon | El Mencho Stoneworks LA",
    description:
      "Craftsman stone installation for Bell Canyon homes—countertops, islands, and architectural slab features from El Mencho Stoneworks LA.",
    intro:
      "Bell Canyon’s custom homes reward materials that feel architectural. El Mencho Stoneworks LA brings marble, quartzite, and granite from slab selection through precision install for kitchens, baths, and living spaces.",
    highlights: [
      "Custom countertops with thoughtful edge profiles",
      "Bookmatched walls that become the room’s focal point",
      "Collaboration with builders on new construction",
    ],
    localNote:
      "New builds and major remodels both benefit from early slab holds and templating after cabinets are locked.",
    faqs: [
      {
        question: "Do you work with builders in Bell Canyon?",
        answer:
          "Yes. We integrate with construction schedules for new homes and large renovations.",
      },
      {
        question: "What’s the process from consult to install?",
        answer:
          "Consult → slab selection → template → fabricate → install. We’ll walk you through each step.",
      },
    ],
  },
  {
    slug: "west-hills",
    name: "West Hills",
    region: "San Fernando Valley",
    title: "Kitchen & Bath Stone in West Hills | El Mencho Stoneworks LA",
    description:
      "Valley-based luxury stone for West Hills kitchens and bathrooms—quartz, marble, and quartzite by El Mencho Stoneworks LA.",
    intro:
      "West Hills families remodeling kitchens and baths get a local fabricator who shows up with precision. El Mencho Stoneworks LA installs countertops, backsplashes, and vanities that elevate everyday rooms without fuss.",
    highlights: [
      "Quartz and quartzite for busy family kitchens",
      "Matching slab backsplashes",
      "Bathroom vanity tops and surrounds",
    ],
    localNote:
      "If you’re choosing between quartz and quartzite, we’ll explain care and look in plain language—no pressure.",
    faqs: [
      {
        question: "Do you offer free estimates in West Hills?",
        answer:
          "Yes. Request a free estimate online or call, and we’ll discuss scope, materials, and next steps.",
      },
      {
        question: "Can you match an existing edge profile?",
        answer:
          "Often yes—bring photos or a sample, and we’ll advise what we can match or improve.",
      },
    ],
  },
  {
    slug: "tarzana",
    name: "Tarzana",
    region: "San Fernando Valley",
    title: "Luxury Slab Installations in Tarzana | El Mencho Stoneworks LA",
    description:
      "Marble islands, slab backsplashes, and custom stone for Tarzana homes by El Mencho Stoneworks LA.",
    intro:
      "Tarzana’s mix of ranch homes and modern remodels is a natural fit for slab stone. We fabricate kitchen islands, full-height backsplashes, and bath vanities for homeowners who want craftsmanship without the runaround.",
    highlights: [
      "Waterfall islands for open kitchens",
      "Full-height slab cooking walls",
      "Fireplace surrounds for living rooms",
    ],
    localNote:
      "Many Tarzana remodels open the kitchen to the living room—stone can quietly tie the spaces together.",
    faqs: [
      {
        question: "How long does fabrication usually take?",
        answer:
          "It depends on slab lead times and complexity. We’ll give a realistic schedule after templating—not a vague promise.",
      },
      {
        question: "Do you seal natural stone?",
        answer:
          "We advise on sealing and care for marble and other natural stones as part of the project conversation.",
      },
    ],
  },
  {
    slug: "encino",
    name: "Encino",
    region: "San Fernando Valley",
    title: "Marble & Quartzite in Encino | El Mencho Stoneworks LA",
    description:
      "Premium stone fabrication for Encino kitchens, baths, and feature walls. Talk to Bossman Eddie at El Mencho Stoneworks LA.",
    intro:
      "Encino clients—from south-of-the-boulevard estates to north-side remodels—trust El Mencho Stoneworks LA for stone that reads as design, not commodity. We fabricate and install with clean seams, true miters, and respectful jobsite manners.",
    highlights: [
      "Statement islands and quiet perimeter counters",
      "Primary suite marble feature walls",
      "Custom bars for entertaining",
    ],
    localNote:
      "Designer-led Encino projects are welcome—we speak slab, edge, and install sequencing fluently.",
    faqs: [
      {
        question: "Can I visit a slab yard with you?",
        answer:
          "When schedules allow, we can guide slab selection so you see the actual material before fabrication.",
      },
      {
        question: "Do you install undermount sinks?",
        answer:
          "Yes. Sink cutouts and mounting are coordinated as part of fabrication and install.",
      },
    ],
  },
  {
    slug: "sherman-oaks",
    name: "Sherman Oaks",
    region: "San Fernando Valley",
    title: "Stone Countertops in Sherman Oaks | El Mencho Stoneworks LA",
    description:
      "Custom marble, quartzite, and quartz fabrication for Sherman Oaks homes by El Mencho Stoneworks LA.",
    intro:
      "Sherman Oaks kitchens and baths benefit from a fabricator who knows Valley homes—older footprints, new open plans, and everything between. El Mencho Stoneworks LA delivers slab work that feels intentional in both.",
    highlights: [
      "Kitchen remodels with slab backsplashes",
      "Bathroom vanities and stone details",
      "Fireplace surrounds for living and family rooms",
    ],
    localNote:
      "Hills and flats alike: we plan access and protection so installs go smoothly on busy residential streets.",
    faqs: [
      {
        question: "Are estimates free in Sherman Oaks?",
        answer: "Yes—free estimates for residential and commercial stone projects.",
      },
      {
        question: "Do you fabricate quartz as well as marble?",
        answer:
          "Yes. Quartz, quartzite, granite, and marble are all part of our everyday work.",
      },
    ],
  },
  {
    slug: "studio-city",
    name: "Studio City",
    region: "San Fernando Valley",
    title: "Custom Stone for Studio City Homes | El Mencho Stoneworks LA",
    description:
      "Luxury slab countertops, islands, and baths for Studio City—fabricated and installed by El Mencho Stoneworks LA.",
    intro:
      "Studio City’s creative homeowners and designers want stone with presence. We fabricate waterfall islands, bookmatched walls, and precise vanity tops for houses and remodels across the neighborhood.",
    highlights: [
      "Design-forward kitchen islands",
      "Feature walls for baths and living spaces",
      "Collaboration with architects and designers",
    ],
    localNote:
      "Tight lots and alley access are common—we plan delivery and install paths before the slab moves.",
    faqs: [
      {
        question: "Can you work in smaller kitchens?",
        answer:
          "Yes. Careful templating and thoughtful seams make slab stone work even in compact footprints.",
      },
      {
        question: "Do you handle commercial reception desks?",
        answer:
          "Select commercial work—such as boutique reception desks and bars—is available. Tell us about the space.",
      },
    ],
  },
  {
    slug: "beverly-hills",
    name: "Beverly Hills",
    region: "Westside",
    title: "Luxury Marble Installation in Beverly Hills | El Mencho Stoneworks LA",
    description:
      "High-end marble, quartzite, and custom slab stone for Beverly Hills residences by El Mencho Stoneworks LA.",
    intro:
      "Beverly Hills projects set a high bar for finish. El Mencho Stoneworks LA fabricates and installs bookmatched feature walls, waterfall islands, and fireplace surrounds with the precision luxury homes require—and the personal accountability of Bossman Eddie.",
    highlights: [
      "Bookmatched marble feature walls",
      "Waterfall islands and full-height backsplashes",
      "Estate kitchens and primary baths",
    ],
    localNote:
      "We treat Beverly Hills installs with extra care around finished floors, art, and occupied homes.",
    faqs: [
      {
        question: "Do you serve Beverly Hills residential projects?",
        answer:
          "Yes. Luxury residential stone fabrication and installation are our focus.",
      },
      {
        question: "Can you match bookmatched slabs?",
        answer:
          "Bookmatching is a specialty—we select and install paired slabs for symmetrical veining.",
      },
    ],
  },
  {
    slug: "bel-air",
    name: "Bel Air",
    region: "Westside",
    title: "Estate Stone Fabrication in Bel Air | El Mencho Stoneworks LA",
    description:
      "Custom slab stone for Bel Air estates—feature walls, islands, and fireplaces by El Mencho Stoneworks LA.",
    intro:
      "Bel Air architecture deserves stone that feels structural. From hillside kitchens to spa baths, El Mencho Stoneworks LA delivers fabricated slab work with clean miters, protected jobsites, and clear communication.",
    highlights: [
      "Large-format kitchen and butler’s pantry stone",
      "Architectural fireplace surrounds",
      "Primary bath slab compositions",
    ],
    localNote:
      "Steep drives and gated access are planned into delivery and install so crews arrive ready.",
    faqs: [
      {
        question: "Do you coordinate with interior designers in Bel Air?",
        answer:
          "Regularly. We’re comfortable in designer-led projects and builder schedules alike.",
      },
      {
        question: "What materials do you recommend for high-traffic kitchens?",
        answer:
          "Quartzite and quality quartz often balance beauty and resilience—we’ll advise based on how you cook and entertain.",
      },
    ],
  },
  {
    slug: "brentwood",
    name: "Brentwood",
    region: "Westside",
    title: "Marble & Quartzite Countertops in Brentwood | El Mencho Stoneworks LA",
    description:
      "Premium stone fabrication and installation for Brentwood kitchens and baths by El Mencho Stoneworks LA.",
    intro:
      "Brentwood homeowners remodeling classic and contemporary homes turn to El Mencho Stoneworks LA for slab countertops, islands, and baths that feel calm, precise, and lasting.",
    highlights: [
      "Kitchen countertops and islands",
      "Full-height slab backsplashes",
      "Floating bathroom vanities",
    ],
    localNote:
      "We help Brentwood clients choose stone that suits both everyday family life and formal entertaining.",
    faqs: [
      {
        question: "Is templating done after cabinets are installed?",
        answer:
          "Yes—accurate templates need finished cabinet lines. We’ll schedule once your GC confirms readiness.",
      },
      {
        question: "Do you provide care instructions?",
        answer:
          "We share honest guidance on sealing and daily care for the stone you choose.",
      },
    ],
  },
  {
    slug: "malibu",
    name: "Malibu",
    region: "Coastal",
    title: "Coastal Luxury Stone in Malibu | El Mencho Stoneworks LA",
    description:
      "Custom stone fabrication for Malibu homes—kitchens, baths, and select outdoor kitchens by El Mencho Stoneworks LA.",
    intro:
      "Malibu homes ask for materials that feel as considered as the view. El Mencho Stoneworks LA fabricates interior slab kitchens and baths, with outdoor kitchen counters as a supporting specialty when the climate and design call for them.",
    highlights: [
      "Interior luxury kitchens and baths",
      "Stone that pairs with coastal light and wood",
      "Select outdoor kitchen countertops",
    ],
    localNote:
      "Coastal conditions matter—we’ll talk materials and finish choices that suit Malibu’s environment.",
    faqs: [
      {
        question: "Do you install outdoor kitchens in Malibu?",
        answer:
          "Select outdoor countertop and stacked-stone veneer work is available; interior slab work remains our primary focus.",
      },
      {
        question: "How do you handle canyon or beach access?",
        answer:
          "We plan delivery logistics carefully for Malibu’s roads and site constraints before fabrication day.",
      },
    ],
  },
  {
    slug: "los-angeles",
    name: "Los Angeles",
    region: "Greater LA",
    title: "Luxury Stone Fabrication in Los Angeles | El Mencho Stoneworks LA",
    description:
      "Los Angeles marble, quartzite, and custom slab installation—kitchens, baths, fireplaces, and feature walls by El Mencho Stoneworks LA.",
    intro:
      "Across Los Angeles—from the Valley to the Westside—El Mencho Stoneworks LA fabricates and installs high-end interior slab stone. Luxury homeowners, designers, architects, and builders work with Bossman Eddie’s team for craftsmanship they can trust.",
    highlights: [
      "Citywide service with Valley-based roots",
      "Residential and select commercial stone",
      "End-to-end: consult through install",
    ],
    localNote:
      "Tell us your neighborhood and project type—we’ll confirm fit, timing, and the right materials conversation.",
    faqs: [
      {
        question: "Which parts of Los Angeles do you serve?",
        answer:
          "We focus on the San Fernando Valley, Los Angeles, Beverly Hills, and nearby Westside and coastal communities listed on our service areas pages.",
      },
      {
        question: "How do I get a free estimate?",
        answer:
          "Use the quote form, call, or text. Share photos if you have them—it helps us advise faster.",
      },
    ],
  },
];

export function cityBySlug(slug: string) {
  return cities.find((c) => c.slug === slug);
}

export const cityNames = cities.map((c) => c.name);
