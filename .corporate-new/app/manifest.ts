import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "BuduTech Services LTD", short_name: "BuduTech", start_url: "/", display: "standalone", background_color: "#ffffff", theme_color: "#0B63CE", icons: [] };
}
