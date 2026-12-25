import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingExcludes: {
    "*": [
      "./public/products/images/**/*.jpg",
      "./public/products/images/**/*.jpeg",
      "./public/products/images/**/*.png",
      "./public/products/images/**/*.webp",
      "./public/*.jpg",
      "./public/*.png",
      "./public/*.webp",
    ],
  },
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
