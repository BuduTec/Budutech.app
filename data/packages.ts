export type Package = {
  name: string;
  price: string;
  description?: string;
  includes: string[];
};

export const packagePrices = {
  "Business Name": {
    Basic: "₦34,999",
    Premium: "₦45,000",
  },

  "Limited Company": {
    Basic: "₦65,000",
    Premium: "₦84,999",
  },

  "NGO / Incorporated Trustees": {
    Basic: "₦130,000",
    Premium: "₦180,000",
  },
} as const;

export function numericPrice(price = "") {
  const value = Number(
    String(price).replace(/[^\d.]/g, "")
  );

  return Number.isFinite(value) ? value : undefined;
}

export function getPackagePrice(
  service: keyof typeof packagePrices,
  packageName: string
) {
  const packages = packagePrices[service];

  if (!packages) return "";

  return (
    packages[
      packageName as keyof typeof packages
    ] || ""
  );
}
