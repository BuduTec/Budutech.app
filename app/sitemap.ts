import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services } from "@/data/services";

// Canonical URLs only. No lastModified: Google uses lastmod only when it is
// consistently and verifiably accurate, and ignores priority/changefreq.
// Build-time dates would claim every page changed on every deploy.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const staticRoutes = ["/", "/about", "/services", "/solutions", "/resources", "/get-started", "/contact", "/privacy", "/terms", "/cac-registration", "/annual-returns"];
  return [
    ...staticRoutes.map((path) => ({ url: `${base}${path}` })),
    ...services.map((service) => ({ url: `${base}/services/${service.slug}` }))
  ];
}
