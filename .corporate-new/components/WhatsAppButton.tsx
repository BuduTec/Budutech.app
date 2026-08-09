import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { whatsappUrl } from "@/lib/site";

type WhatsAppButtonProps = {
  service?: string;
  packageName?: string;
  message?: string;
  label?: string;
  className?: string;
};

export default function WhatsAppButton({
  service = "CAC Registration",
  packageName = "",
  message,
  label = "Chat on WhatsApp",
  className = "",
}: WhatsAppButtonProps) {
  const href = message
    ? whatsappUrl(message)
    : getWhatsAppUrl({
        service,
        packageName,
      });

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Contact BuduTech about ${service}`}
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 font-bold text-white transition hover:opacity-90 ${className}`}
    >
      <MessageCircle size={20} aria-hidden="true" />
      {label}
    </a>
  );
}
