import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants/site";
import { PRODUCTS } from "@/lib/content/products";

/**
 * Served at /sitemap.xml and referenced from robots.txt. Lists only the public,
 * indexable pages. Submit this URL in Google Search Console so new pages are
 * discovered without waiting for a crawl to find them.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: SITE_URL, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/register`, lastModified, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/pricing`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/about`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/login`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/terms`, lastModified, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/aml`, lastModified, changeFrequency: "yearly", priority: 0.2 },
    ...PRODUCTS.map((p) => ({
      url: `${SITE_URL}/products?tab=${p.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
