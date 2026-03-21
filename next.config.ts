import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",            // Static export for GitHub Pages
  basePath: "/khelozone",      // Your repository name
  assetPrefix: "/khelozone/",  // Fixes images, CSS, JS paths
  images: {
    unoptimized: true          // Required for static export
  },
  reactStrictMode: true
};

export default nextConfig;
