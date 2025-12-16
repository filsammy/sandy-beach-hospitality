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
=======
  /* config options here */
  output: "standalone",
>>>>>>> a379967 (pipeline)
};

export default nextConfig;
