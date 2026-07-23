import type { NextConfig } from "next";

const repo = "emergency-hvac-ottawa";
const isGhPages = process.env.GH_PAGES === "1";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  ...(isGhPages
    ? {
        basePath: `/${repo}`,
        assetPrefix: `/${repo}/`,
      }
    : {}),
};

export default nextConfig;
