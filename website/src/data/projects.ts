import type { ImageKey } from "./images";

export type ProjectCategory =
  | "kitchens"
  | "bathrooms"
  | "fireplaces"
  | "feature-walls"
  | "bars";

export type ProjectLayout = "wide" | "standard" | "portrait";

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  image: ImageKey;
  caption: string;
  /** Editorial grid span hint */
  layout?: ProjectLayout;
  /** Show in the featured strip above the gallery */
  featured?: boolean;
};

export const projectCategories: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "kitchens", label: "Kitchens" },
  { id: "bathrooms", label: "Bathrooms" },
  { id: "fireplaces", label: "Fireplaces" },
  { id: "feature-walls", label: "Feature Walls" },
  { id: "bars", label: "Bars" },
];

export const projects: Project[] = [
  {
    id: "bookmatched-bath-wall",
    title: "Bookmatched marble bath wall",
    category: "feature-walls",
    image: "heroHome",
    caption: "Floor-to-ceiling bookmatched slabs behind a freestanding tub.",
    layout: "portrait",
    featured: true,
  },
  {
    id: "waterfall-island",
    title: "Waterfall kitchen island",
    category: "kitchens",
    image: "island",
    caption: "Grey marble island with matching slab backsplash.",
    layout: "wide",
    featured: true,
  },
  {
    id: "slab-backsplash",
    title: "Full-height slab backsplash",
    category: "kitchens",
    image: "backsplash",
    caption: "Continuous marble wall behind a professional range hood.",
    layout: "portrait",
  },
  {
    id: "fireplace-surround",
    title: "Mitered fireplace surround",
    category: "fireplaces",
    image: "fireplace",
    caption: "Bookmatched grey marble with mitered returns.",
    layout: "wide",
    featured: true,
  },
  {
    id: "floating-vanity",
    title: "Floating marble vanity",
    category: "bathrooms",
    image: "vanity",
    caption: "Vessel sink on a custom stone vanity top.",
    layout: "standard",
  },
  {
    id: "fluted-reception",
    title: "Fluted marble reception desk",
    category: "bars",
    image: "heroServices",
    caption: "Angled bar with fluted stone front.",
    layout: "standard",
  },
  {
    id: "fluted-bar-front",
    title: "Custom fluted stone bar",
    category: "bars",
    image: "barStraight",
    caption: "Straight-on view of fluted fabrication details.",
    layout: "wide",
  },
  {
    id: "onyx-wet-bar",
    title: "Banded stone wet bar",
    category: "bars",
    image: "wetBar",
    caption: "Onyx-look slab with hammered sink.",
    layout: "portrait",
  },
];
