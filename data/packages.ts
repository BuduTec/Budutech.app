export type Package = {
  name: string;
  price: string;
  description: string;
  includes: string[];
};

export const packagePrices = {
  "Business Name": { Basic: "₦34,999", Premium: "₦45,000" },
  "Limited Company": { Basic: "₦65,000", Premium: "₦84,999" },
  "NGO / Incorporated Trustees": { Basic: "₦130,000", Premium: "₦180,000" },
} as const;

export const packageCatalog: Record<keyof typeof packagePrices, Package[]> = {
  "Business Name": [
    { name: "Basic", price: "₦34,999", description: "The essentials to get your business formally registered.", includes: ["CAC registration certificate", "Status Report", "JTB TIN", "Registration guidance", "VIP access to business grants alerts"] },
    { name: "Premium", price: "₦45,000", description: "Everything in Basic, with extra tools for a stronger business presence.", includes: ["Everything in Basic", "Professional business letterhead", "Google Business Profile setup"] },
  ],
  "Limited Company": [
    { name: "Basic", price: "₦65,000", description: "A solid corporate setup for founders ready to operate as a limited company.", includes: ["CAC incorporation certificate", "Status Report", "JTB TIN", "Registration guidance"] },
    { name: "Premium", price: "₦84,999", description: "A fuller company setup with practical tools for credibility and visibility.", includes: ["Everything in Basic", "Professional company letterhead", "Google Business Profile setup"] },
  ],
  "NGO / Incorporated Trustees": [
    { name: "Basic", price: "₦130,000", description: "Structured support for setting up your organisation through incorporated trustees.", includes: ["Registration guidance", "Trustees and documentation support", "Filing coordination", "Registration status follow-up"] },
    { name: "Premium", price: "₦180,000", description: "A more complete setup with added visibility support.", includes: ["Everything in Basic", "Professional organisation letterhead", "Google Business Profile setup"] },
  ],
};

export function numericPrice(price = "") {
  const value = Number(String(price).replace(/[^\d.]/g, ""));
  return Number.isFinite(value) ? value : undefined;
}

export function getPackagePrice(service: keyof typeof packagePrices, packageName: string) {
  const packages = packagePrices[service];
  return packages?.[packageName as keyof typeof packages] || "";
}
