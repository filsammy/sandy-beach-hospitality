import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone', // Enables standalone output for Docker deployments
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.tiktokcdn.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
