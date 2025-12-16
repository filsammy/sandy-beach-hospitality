import type { NextConfig } from "next";

const nextConfig: NextConfig = {
<<<<<<< HEAD
  /* config options here */
  output: "standalone",
=======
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
>>>>>>> 10d3b8cd30c8d6adce35f26ba01f9a087cc97f71
};

export default nextConfig;
