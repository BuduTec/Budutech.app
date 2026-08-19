import { site, whatsappUrl } from "@/lib/site";
import {
  getPackagePrice,
} from "@/data/packages";

export type WhatsAppLeadOptions = {
  service?: string;
  packageName?: string;
};

export type DetailedWhatsAppLead = {
  fullName: string;
  phone: string;
  email?: string;
  serviceType: "Business Name" | "Limited Company" | "NGO / Incorporated Trustees" | string;
  packageTier?: "Basic" | "Premium" | string;
  preferredName?: string;
  alternateName?: string;
  businessDescription?: string;
  stateOrCity?: string;
};

export function createDetailedRegistrationMessage(lead: DetailedWhatsAppLead): string {
  const price = getPackagePrice(
    (lead.serviceType as "Business Name" | "Limited Company" | "NGO / Incorporated Trustees") || "Business Name",
    lead.packageTier || "Basic"
  );

  const packageLabel = lead.packageTier
    ? `${lead.packageTier === "Basic" ? "Regular" : lead.packageTier} Package${price ? ` (${price})` : ""}`
    : "Standard";

  const lines = [
    `Hello BuduTech, I came from your website and I want to register my business with CAC.`,
    ``,
    `--- APPLICANT DETAILS ---`,
    `Full Name: ${lead.fullName.trim() || "[Not specified]"}`,
    `WhatsApp / Phone: ${lead.phone.trim() || "[Not specified]"}`,
  ];

  if (lead.email?.trim()) {
    lines.push(`Email Address: ${lead.email.trim()}`);
  }

  if (lead.stateOrCity?.trim()) {
    lines.push(`Location: ${lead.stateOrCity.trim()}`);
  }

  lines.push(
    ``,
    `--- REGISTRATION DETAILS ---`,
    `Entity Type: ${lead.serviceType}`,
    `Package: ${packageLabel}`,
    `Preferred Business Name: ${lead.preferredName?.trim() || "[To be discussed]"}`
  );

  if (lead.alternateName?.trim()) {
    lines.push(`Alternative Name Option: ${lead.alternateName.trim()}`);
  }

  if (lead.businessDescription?.trim()) {
    lines.push(`Nature of Business: ${lead.businessDescription.trim()}`);
  }

  lines.push(
    ``,
    `Please check the name availability, confirm requirements, and guide me on the next steps.`
  );

  return lines.join("\n");
}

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
