import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "BuduTech Services LTD", short_name: "BuduTech", start_url: "/", display: "standalone", background_color: "#ffffff", theme_color: "#0b1f3a", icons: [{ src: "/brand/budutech-icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" }, { src: "/brand/apple-touch-icon.png", sizes: "180x180", type: "image/png", purpose: "any" }] };
}
