import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,

  // Static winter appeal landing page lives in public/winter-gaza/index.html
  async rewrites() {
    return [
      { source: "/winter-gaza", destination: "/winter-gaza/index.html" },
    ];
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
};

export default nextConfig;