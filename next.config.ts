import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: process.env.NODE_ENV === "production" ? "/my-christmas-journal" : "",
  images: {
    unoptimized: true,
    localPatterns: [
      { pathname: "/images/**", search: "" },
      { pathname: "/images/home/my-story/face.png", search: "?v=2026-11-27" },
    ],
  },
  cacheComponents: true,
  partialPrefetching: true,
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
