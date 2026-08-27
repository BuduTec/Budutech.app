import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "BuduTech | Business Registration, Compliance & Technology",
    template: "%s | BuduTech"
  },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "BuduTech | Build Your Business Properly",
    description: site.description,
    url: site.url,
    siteName: site.shortName,
    type: "website"
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
