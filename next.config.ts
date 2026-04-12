import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  output: "export", // Static export for GitHub Pages
  basePath: isProd ? "/khelozone" : "",
  assetPrefix: isProd ? "/khelozone/" : undefined,
  images: {
    unoptimized: true, // Required for static export
  },
  reactStrictMode: true,
  devIndicators: false,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;