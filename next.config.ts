import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  // Allow the loopback address used by this machine's local development browser.
  allowedDevOrigins: ["127.0.0.1"],
  // The custom domain serves this project from the domain root.
  basePath: "",
  images: {
    unoptimized: true,
    localPatterns: [
      { pathname: "/images/**", search: "" },
      { pathname: "/images/home/my-story/face.png", search: "?v=2026-11-27" },
    ],
  },
  experimental: {
    cpus: 1,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
