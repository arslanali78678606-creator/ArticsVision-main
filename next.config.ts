import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",      // ← generates static HTML/CSS/JS in /out folder
  trailingSlash: true,   // ← ensures correct paths on shared hosting
  images: {
    unoptimized: true,   // ← required for static export (no server)
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
