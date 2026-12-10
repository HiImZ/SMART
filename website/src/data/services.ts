import { images, type ImageKey } from "./images";

export type Service = {
  id: string;
  title: string;
  shortTitle: string;
  href: string;
  summary: string;
  description: string;
  image: ImageKey;
};

export const services: Service[] = [
  {
    id: "countertops",
    title: "Marble, Quartzite & Quartz Countertops",
    shortTitle: "Countertops",
    href: "/services/#countertops",
    summary: "Precision-fabricated slab countertops for kitchens and baths.",
    description:
      "From quiet quartz to statement quartzite and classic marble, we fabricate and install countertops that fit your cabinets, appliances, and daily life—mitered edges, undermount sinks, and clean seams included.",
    image: "wetBar",
  },
  {
    id: "islands",
    title: "Waterfall-Edge Kitchen Islands",
    shortTitle: "Kitchen Islands",
    href: "/services/#islands",
    summary: "Dramatic waterfall islands that turn the kitchen into a showpiece.",
    description:
      "A waterfall island brings the slab down the sides for a continuous, gallery-like look. We template carefully, match grain, and install so the edges meet with the precision luxury homes expect.",
    image: "island",
  },
  {
    id: "backsplashes",
    title: "Full-Height Slab Backsplashes",
    shortTitle: "Backsplashes",
    href: "/services/#backsplashes",
    summary: "Floor-to-cabinet slab backsplashes for a seamless kitchen wall.",
    description:
      "Full-height slab backsplashes eliminate tile grout lines and let the stone carry the room. Ideal behind ranges and along cooking walls where a single, continuous surface makes the kitchen feel finished.",
    image: "backsplash",
  },
  {
    id: "feature-walls",
    title: "Bookmatched Marble Feature Walls",
    shortTitle: "Feature Walls",
    href: "/services/#feature-walls",
    summary: "Bookmatched slabs that create a true architectural moment.",
    description:
      "Bookmatching mirrors slab veining into a butterfly pattern—perfect behind freestanding tubs, in foyers, or as living-room statements. We select paired slabs and install for seamless alignment.",
    image: "heroHome",
  },
  {
    id: "fireplaces",
    title: "Stone Fireplace Surrounds",
    shortTitle: "Fireplaces",
    href: "/services/#fireplaces",
    summary: "Mitered surrounds that wrap the firebox like solid stone.",
    description:
      "Fireplace surrounds demand crisp miters and careful grain flow. We fabricate bookmatched and continuous-vein surrounds that feel architectural—not like thin cladding.",
    image: "fireplace",
  },
  {
    id: "bathrooms",
    title: "Bathroom Vanities & Stone Sinks",
    shortTitle: "Bathrooms",
    href: "/services/#bathrooms",
    summary: "Floating vanities, vessel tops, and custom stone baths.",
    description:
      "Primary baths deserve stone that feels intentional: floating vanities, thick mitered edges, and carefully cut openings for vessel or undermount sinks. We fabricate for wet rooms with the same care as kitchen islands.",
    image: "vanity",
  },
  {
    id: "bars",
    title: "Custom Stone Bars & Reception Desks",
    shortTitle: "Bars & Desks",
    href: "/services/#bars",
    summary: "Wet bars, fluted fronts, and reception desks for home and commercial.",
    description:
      "Home bars and reception desks are where stone meets hospitality. We build fluted fronts, waterfall returns, and durable tops for residential wet bars and boutique commercial spaces.",
    image: "heroServices",
  },
  {
    id: "outdoor",
    title: "Outdoor Kitchens & Stacked-Stone Veneer",
    shortTitle: "Outdoor",
    href: "/services/#outdoor",
    summary: "Secondary specialty: outdoor counters and stacked-stone veneer.",
    description:
      "For outdoor kitchens, we fabricate weather-appropriate countertops and can pair them with stacked-stone veneer. This is a supporting service—ask us what’s right for your climate and layout.",
    image: "craftsman",
  },
];

export const homeServiceGrid = services.filter((s) =>
  ["countertops", "islands", "feature-walls", "fireplaces", "bathrooms", "bars"].includes(s.id),
);

export function serviceById(id: string) {
  return services.find((s) => s.id === id);
}

export { images };
