import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site is fully static: every page is generated at build time (SSG).
  reactCompiler: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75],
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
