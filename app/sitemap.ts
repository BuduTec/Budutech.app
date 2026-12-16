import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const staticRoutes = ["/", "/about", "/services", "/solutions", "/resources", "/get-started", "/contact", "/privacy", "/terms", "/cac-registration", "/annual-returns"];
  return [
    ...staticRoutes.map((path) => ({ url: `${base}${path}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: path === "/" ? 1 : .7 })),
    ...services.map((service) => ({ url: `${base}/services/${service.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: .8 }))
  ];
}
