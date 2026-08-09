import { site, whatsappUrl } from "@/lib/site";
import { getPackagePrice } from "@/data/packages";

export type WhatsAppLeadOptions = {
  service?: string;
  packageName?: string;
  name?: string;
  email?: string;
};

export function createWhatsAppMessage({ service = "CAC Registration", packageName = "", name = "", email = "" }: WhatsAppLeadOptions = {}) {
  const packagePrice =
    service === "Business Name" || service === "Limited Company" || service === "NGO / Incorporated Trustees"
      ? getPackagePrice(service, packageName)
      : "";

  const packageLine = packageName ? `${packageName} Package${packagePrice ? ` (${packagePrice})` : ""}` : "Not yet selected";
  const identity = name ? `Hello BuduTech, my name is ${name}.` : "Hello BuduTech,";

  if (service === "Business Name") {
    return `${identity} I found BuduTech through your website and I'd like to register my business name in Nigeria.\n\nPackage: ${packageLine}${email ? `\nEmail: ${email}` : ""}\n\nPlease confirm the requirements and next steps for me.`;
  }

  if (service === "Limited Company") {
    return `${identity} I found BuduTech through your website and I'd like to register a Limited Liability Company in Nigeria.\n\nPackage: ${packageLine}${email ? `\nEmail: ${email}` : ""}\n\nPlease confirm the requirements and next steps for me.`;
  }

  if (service === "NGO / Incorporated Trustees") {
    return `${identity} I found BuduTech through your website and I'd like to register an NGO / Incorporated Trustees organisation in Nigeria.\n\nPackage: ${packageLine}${email ? `\nEmail: ${email}` : ""}\n\nPlease confirm the requirements and next steps for me.`;
  }

  if (service === "UK Company Registration") {
    return `${identity} I found BuduTech through your website and I'm interested in UK company registration.${email ? `\nEmail: ${email}` : ""}\n\nPlease confirm the requirements, process and next steps for me.`;
  }

  if (service === "US Company Registration") {
    return `${identity} I found BuduTech through your website and I'm interested in US company registration.${email ? `\nEmail: ${email}` : ""}\n\nPlease confirm the requirements, process and next steps for me.`;
  }

  return `${identity} I found BuduTech through your website and I'd like to get started.\n\nService: ${service}\nPackage: ${packageLine}${email ? `\nEmail: ${email}` : ""}\n\nPlease confirm the requirements and next steps for me.`;
}

export function getWhatsAppUrl(options: WhatsAppLeadOptions = {}) {
  return whatsappUrl(createWhatsAppMessage(options));
}
