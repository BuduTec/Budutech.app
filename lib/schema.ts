import { site } from "./site";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    logo: `${site.url}/brand/budutech-icon-512.png`,
    description: site.description,
    identifier: { "@type": "PropertyValue", propertyID: "RC", value: site.rcNumber },
    founder: { "@type": "Person", name: site.founder },
    areaServed: site.locations.map((name) => ({ "@type": "Country", name }))
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.shortName,
    url: site.url,
    publisher: { "@type": "Organization", name: site.name }
  };
}
