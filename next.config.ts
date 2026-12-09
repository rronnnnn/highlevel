import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // needed because each language has its own root layout
    globalNotFound: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
