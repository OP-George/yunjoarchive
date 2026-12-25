import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/work", destination: "/shop", permanent: true },
      { source: "/work/:slug", destination: "/shop/:slug", permanent: true },
      { source: "/news", destination: "/about", permanent: true },
    ];
  },
};

export default nextConfig;
