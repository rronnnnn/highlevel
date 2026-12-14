import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // needed because each language has its own root layout
    globalNotFound: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Argus Eyes (NGO page): a standalone file in public/, served without .html
  async rewrites() {
    return [{ source: "/arguseyes", destination: "/arguseyes.html" }];
  },
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
