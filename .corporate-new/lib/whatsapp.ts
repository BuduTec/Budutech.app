import { site, whatsappUrl } from "@/lib/site";
import {
  getPackagePrice,
} from "@/data/packages";

export type WhatsAppLeadOptions = {
  service?: string;
  packageName?: string;
};

export function createWhatsAppMessage({
  service = "CAC Registration",
  packageName = "",
}: WhatsAppLeadOptions = {}) {
  const isNigeria =
    service.includes("Business Name") ||
    service.includes("Limited Company") ||
    service.includes("NGO") ||
    service.includes("CAC");

  let price = "";

  if (service === "Business Name") {
    price = getPackagePrice(
      "Business Name",
      packageName
    );
  }

  if (service === "Limited Company") {
    price = getPackagePrice(
      "Limited Company",
      packageName
    );
  }

  if (service === "NGO / Incorporated Trustees") {
    price = getPackagePrice(
      "NGO / Incorporated Trustees",
      packageName
    );
  }

  const packageLine = packageName
    ? `${packageName} Package${price ? ` (${price})` : ""}`
    : "Not yet selected";

  if (isNigeria) {
    return `Hello BuduTech, I came from your website and I'd like to proceed with my business registration.

Registration type: ${service}
Package: ${packageLine}

Please confirm the requirements and next steps for me.`;
  }

  if (service === "UK Company Registration") {
    return `Hello BuduTech, I came from your website and I'm interested in UK company registration.

Service: UK Company Registration
Package: ${packageLine}

Please confirm the requirements, process and next steps for me.`;
  }

  if (service === "US Company Registration") {
    return `Hello BuduTech, I came from your website and I'm interested in US company registration.

Service: US Company Registration
Package: ${packageLine}

Please confirm the requirements, process and next steps for me.`;
  }

  return `Hello BuduTech, I came from your website and I'd like to get started.

Service: ${service}
Package: ${packageLine}

Please confirm the requirements and next steps for me.`;
}

export function getWhatsAppUrl(
  options: WhatsAppLeadOptions = {}
) {
  return whatsappUrl(
    createWhatsAppMessage(options)
  );
}
