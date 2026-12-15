import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Marketing URLs use lowercase, hyphenated slugs with a trailing slash (e.g. /pricing/).
  trailingSlash: true,
  cacheComponents: true,
  partialPrefetching: true,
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
