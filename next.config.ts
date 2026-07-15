import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  allowedDevOrigins: ["127.0.0.1"],
  experimental: { optimizePackageImports: ["@mui/material", "@mui/icons-material"] },
};

export default nextConfig;
