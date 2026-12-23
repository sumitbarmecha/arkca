import type { NextConfig } from "next";
import { legacyRedirects } from "./lib/redirects";

const isGithubPages = process.env.GITHUB_PAGES === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

if (!isGithubPages && process.env.NODE_ENV === "development") {
  const { initOpenNextCloudflareForDev } = await import("@opennextjs/cloudflare");
  initOpenNextCloudflareForDev();
}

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
  ...(isGithubPages
    ? {
        output: "export" as const,
        basePath,
        images: { unoptimized: true, remotePatterns },
        typescript: { ignoreBuildErrors: true },
        eslint: { ignoreDuringBuilds: true },
      }
    : {
        images: { remotePatterns },
        async redirects() {
          return legacyRedirects;
        },
      }),
};

export default nextConfig;
