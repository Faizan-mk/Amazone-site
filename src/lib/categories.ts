export const categories = {
  kitchen: { label: "Kitchen", tint: "green" },
  pantry: { label: "Pantry", tint: "gold" },
  drawers: { label: "Drawers", tint: "green" },
  "under-sink": { label: "Under sink", tint: "gold" },
  bathroom: { label: "Bathroom", tint: "green" },
  renters: { label: "Renters", tint: "gold" },
  "cozy-finds": { label: "Cozy finds", tint: "green" },
} as const;

export type CategorySlug = keyof typeof categories;

export const categorySlugs = Object.keys(categories) as CategorySlug[];

export function isCategorySlug(value: string): value is CategorySlug {
  return value in categories;
}

export function categoryLabel(slug: string): string {
  return isCategorySlug(slug) ? categories[slug].label : slug;
}
