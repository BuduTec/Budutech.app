import type { Metadata } from "next";
import CACRegistrationClient from "./client";

export const metadata: Metadata = {
  title: "CAC Registration in Nigeria | BuduTech Services LTD",
  description:
    "Register your Business Name, Limited Liability Company, NGO, Church or Association with BuduTech Services LTD. Transparent process, nationwide service and WhatsApp support.",
};

export default function CACRegistrationPage() {
  return <CACRegistrationClient />;
}
