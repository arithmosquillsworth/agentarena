import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  distDir: "dist",
  images: {
    unoptimized: true,
  },
  // Enable trailing slashes for static export
  trailingSlash: true,
};

export default nextConfig;
