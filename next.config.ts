import type { NextConfig } from "next";

// Set by the GitHub Pages workflow (e.g. "/arkca"). Empty for local dev and custom domains.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const remotePatterns = [
  {
    protocol: "https" as const,
    hostname: "arkcacorporate.com",
    pathname: "/wp-content/uploads/**",
  },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  trailingSlash: true,
  agentRules: false,
  experimental: {
    agentUpgrade: "security",
  },
  images: { remotePatterns },
  // Static export is only needed for GitHub Pages; `next dev` is unaffected.
  ...(process.env.GITHUB_PAGES === "true"
    ? { output: "export" as const, basePath, images: { unoptimized: true, remotePatterns } }
    : {}),
};

export default nextConfig;
