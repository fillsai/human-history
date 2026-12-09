import type { NextConfig } from "next";

const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }];

const nextConfig: NextConfig = {
  // No static export: the PDF route and passcode unlock need a server runtime. Every page except the
  // library routes is still prerendered at build time.
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      { source: "/library", headers: noindex },
      { source: "/library/:path*", headers: noindex },
      { source: "/api/library/:path*", headers: noindex },
      { source: "/api/library-unlock", headers: noindex },
    ];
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
