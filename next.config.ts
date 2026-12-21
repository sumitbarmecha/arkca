import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import { legacyRedirects } from "./lib/redirects";

// Needs Node >= 22 (wrangler). Only runs under `next dev`; builds are unaffected.
if (process.env.NODE_ENV === "development") initOpenNextCloudflareForDev();

const nextConfig: NextConfig = {
  reactStrictMode: true,
  trailingSlash: true,
  agentRules: false,
  experimental: {
    agentUpgrade: "security",
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "arkcacorporate.com", pathname: "/wp-content/uploads/**" }],
  },
  async redirects() {
    return legacyRedirects;
  },
};

export default nextConfig;

