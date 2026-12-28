import type { NextConfig } from "next";

// Extra hostnames that may load the dev server's scripts (`next dev` only).
// Next.js serves them to localhost alone, so a page opened through the
// server's public address loads but never becomes interactive: menus and
// buttons do nothing. List the hostnames in DEV_ORIGINS, comma-separated,
// in .env.development.local (not committed).
const devOrigins = (process.env.DEV_ORIGINS ?? "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

const nextConfig: NextConfig = {
  output: "export",
  allowedDevOrigins: devOrigins,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
