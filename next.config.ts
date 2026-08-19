import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',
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
      {
        source: '/cac',
        destination: '/cac-registration',
        permanent: true,
      },
    ]
  },
};

export default nextConfig;
