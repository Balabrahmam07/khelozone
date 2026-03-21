import type { NextConfig } from "next";

/** @type {import('next').NextConfig} */
const nextConfig = {
   output: "export", // Enables static export
   basePath: "/<repository-name>", // Replace with your GitHub repository name
   images: { unoptimized: true }, // Disable server-based image optimization
   reactStrictMode: true,
};
module.exports = nextConfig;
