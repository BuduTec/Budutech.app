import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/lib/site";
import Analytics from "@/components/Analytics";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "BuduTech | Business Registration, Compliance & Technology",
    template: "%s | BuduTech"
  },
  description: site.description,
  openGraph: {
    title: "BuduTech | Build Your Business Properly",
    description: site.description,
    url: site.url,
    siteName: site.shortName,
    type: "website",
    locale: "en_NG"
  },
  twitter: {
    card: "summary_large_image",
    title: "BuduTech | Build Your Business Properly",
    description: site.description
  },
  robots: { index: true, follow: true }
};

// Verified facts only. Same @id the blog uses, so both hosts describe one
// organization. No sameAs here: the social handles in lib/site.ts are
// unverified; the blog schema carries the verified profile URLs.
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url.replace(/\/$/, "")}/#organization`,
  name: "BuduTech Services Limited",
  alternateName: site.shortName,
  url: site.url,
  description: site.description,
  email: site.email,
  telephone: site.phone,
  identifier: `RC ${site.rcNumber}`,
  founder: { "@type": "Person", name: site.founder },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Port Harcourt",
    addressRegion: "Rivers State",
    addressCountry: "NG"
  }
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url.replace(/\/$/, "")}/#website`,
  name: site.shortName,
  url: `${site.url.replace(/\/$/, "")}/`,
  publisher: { "@id": `${site.url.replace(/\/$/, "")}/#organization` },
  inLanguage: "en-NG"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c") }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema).replace(/</g, "\\u003c") }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
