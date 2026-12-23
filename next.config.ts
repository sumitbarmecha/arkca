import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import { legacyRedirects } from "./lib/redirects";

// Needs Node >= 22 (wrangler). Only runs under `next dev`; builds are unaffected.
if (process.env.NODE_ENV === "development") initOpenNextCloudflareForDev();

const isGithubPages = process.env.GITHUB_PAGES === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const remotePatterns = [
  { protocol: "https" as const, hostname: "arkcacorporate.com", pathname: "/wp-content/uploads/**" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  trailingSlash: true,
  agentRules: false,
  experimental: {
    agentUpgrade: "security",
  },
  images: isGithubPages ? { unoptimized: true, remotePatterns } : { remotePatterns },
  ...(isGithubPages
    ? { output: "export" as const, basePath }
    : {
        async redirects() {
          return legacyRedirects;
        },
      }),
};

export default nextConfig;

