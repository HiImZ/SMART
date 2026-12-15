import { withBase } from "../lib/paths";
export type SiteImage = {
  id: string;
  slug: string;
  width: number;
  height: number;
  alt: string;
  objectPosition?: string;
};

export const images = {
  heroHome: {
    id: "IMG_2669",
    slug: "bookmatched-marble-feature-wall-freestanding-tub",
    width: 1674,
    height: 2000,
    alt: "Bookmatched marble feature wall behind a freestanding bathtub, custom stone installation in Los Angeles",
    objectPosition: "50% 40%",
  },
  heroServices: {
    id: "IMG_1960",
    slug: "fluted-marble-bar-reception-desk-angled",
    width: 2000,
    height: 1349,
    alt: "Grey-brown marble reception desk with fluted stone front, custom fabricated bar in Los Angeles",
    objectPosition: "50% 45%",
  },
  backsplash: {
    id: "IMG_0027",
    slug: "full-height-marble-slab-backsplash-range-hood",
    width: 1500,
    height: 2000,
    alt: "Full-height marble slab backsplash behind a stainless range hood, luxury kitchen stone in Los Angeles",
    objectPosition: "50% 35%",
  },
  island: {
    id: "IMG_0846",
    slug: "waterfall-edge-marble-kitchen-island",
    width: 1562,
    height: 2000,
    alt: "Waterfall-edge grey marble kitchen island with matching slab backsplash in Los Angeles",
    objectPosition: "45% 40%",
  },
  fireplace: {
    id: "IMG_2647",
    slug: "bookmatched-marble-fireplace-surround",
    width: 2000,
    height: 1521,
    alt: "Bookmatched grey marble fireplace surround with mitered returns, custom stone fireplace Los Angeles",
    objectPosition: "50% 45%",
  },
  barStraight: {
    id: "IMG_1959",
    slug: "fluted-marble-bar-straight-on",
    width: 2000,
    height: 1394,
    alt: "Straight-on view of fluted marble stone bar with custom fabrication details in Los Angeles",
    objectPosition: "50% 40%",
  },
  vanity: {
    id: "IMG_0232",
    slug: "floating-marble-vanity-vessel-sink",
    width: 2000,
    height: 1414,
    alt: "Floating marble bathroom vanity with vessel sink, custom stone vanity Los Angeles",
    objectPosition: "50% 45%",
  },
  wetBar: {
    id: "IMG_0982",
    slug: "banded-onyx-stone-wet-bar-hammered-sink",
    width: 1634,
    height: 2000,
    alt: "Banded onyx-look stone wet bar with hammered sink, custom stone bar installation Los Angeles",
    objectPosition: "50% 40%",
  },
  slabs: {
    id: "IMG_1339",
    slug: "bookmatched-calacatta-slabs-stone-yard",
    width: 2000,
    height: 1349,
    alt: "Bookmatched Calacatta marble slabs on a crane clamp at the stone yard for Los Angeles fabrication",
    objectPosition: "50% 40%",
  },
  craftsman: {
    id: "IMG_1092",
    slug: "craftsman-installing-countertop-outdoor-kitchen",
    width: 1612,
    height: 2000,
    alt: "Craftsman setting a stone countertop on a stacked-stone outdoor kitchen in Los Angeles",
    objectPosition: "45% 35%",
  },
} as const satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;

export function imagePaths(slug: string) {
  return {
    avif: withBase(`/images/${slug}.avif`),
    webp: withBase(`/images/${slug}.webp`),
    jpeg: withBase(`/images/${slug}.jpg`),
  };
}
