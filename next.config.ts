import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" }
    ]
  },
  async redirects() {
    return [
      { source: "/services/limited-company-registration", destination: "/services/limited-liability-company-registration", permanent: true },
      { source: "/services/ngo-incorporated-trustees", destination: "/services/ngo-church-association-registration", permanent: true },
      { source: "/services/us-company-registration", destination: "/services/us-llc-registration", permanent: true }
    ];
  }
};
export default nextConfig;
