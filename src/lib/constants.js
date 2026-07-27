export const API_BASE_URL = "https://fakestoreapi.com";

export const APP_NAME = "BigOmah";

export const NAV_CATEGORIES = [
  { label: "Electronics", slug: "electronics", apiCategory: "electronics" },
  { label: "Health & Beauty", slug: "health-beauty", apiCategory: "jewelery" },
  { label: "Home & Office", slug: "home-office", apiCategory: "men's clothing" },
  { label: "Computing", slug: "computing", apiCategory: "electronics" },
];

export const CATEGORY_BY_SLUG = Object.fromEntries(
  NAV_CATEGORIES.map((category) => [category.slug, category])
);

export const FOOTER_LINKS = {
  categories: ["Fashion", "Health & Beauty", "Home & Office", "Computing"],
  company: ["About", "Blog", "Contact", "Refunds", "Shipping"],
  support: ["Help Center", "Track Order", "Returns", "FAQs"],
};

export const HERO_IMAGE =
  "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1600&q=80";
