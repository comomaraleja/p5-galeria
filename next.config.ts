import type { NextConfig } from "next";

// En GitHub Pages el sitio vive en /<repo>; el workflow define NEXT_PUBLIC_BASE_PATH.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  // cacheComponents / partialPrefetching (activados por create-next-app) no son
  // compatibles con output: "export", que necesitamos para GitHub Pages.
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
