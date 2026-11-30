import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    agentUpgrade: "security",
  },
  cacheComponents: true,
  // The Decision Models demos moved under /dm: the old addresses (in published articles and videos) still work
  async redirects() {
    return ["1-jev", "2-jev-and-gemini", "3-jev-images", "compare"].flatMap((s) => [
      { source: `/${s}`, destination: `/dm/${s}`, permanent: true },
      { source: `/${s}/:path*`, destination: `/dm/${s}/:path*`, permanent: true },
    ]);
  },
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
