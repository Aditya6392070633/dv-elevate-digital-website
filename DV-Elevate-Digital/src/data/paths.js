import { categories, services } from "./services.js";
import { blog } from "./blog.js";
export const paths = [
  "/",
  "/about",
  "/services",
  "/portfolio",
  "/process",
  "/blog",
  "/contact",
  "/privacy-policy",
  "/terms",
  ...categories.map((c) => `/services/${c.slug}`),
  ...services.map((s) => `/services/${s.category}/${s.slug}`),
  ...blog.map((p) => `/blog/${p.slug}`),
];
