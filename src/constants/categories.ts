export const CATEGORY_MAP: Record<string, { id: number; name: string }> = {
  "smart-watches": {
    id: 1,
    name: "Smart Watches",
  },
  earbuds: {
    id: 2,
    name: "Earbuds",
  },
  headphones: {
    id: 3,
    name: "Headphones",
  },
  bestsellers: {
    id: 4,
    name: "BestSellers",
  },
};

export const getCategoryIdFromSlug = (slug: string): number | null => {
  return CATEGORY_MAP[slug]?.id || null;  // -> return id or null
};

export const getCategoryNameFromSlug = (slug: string): string | null => {
  return CATEGORY_MAP[slug]?.name || null; // -> return name or null
};