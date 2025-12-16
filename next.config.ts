import type { NextConfig } from "next";

const nextConfig: NextConfig = {
<<<<<<< HEAD
<<<<<<< HEAD
  /* config options here */
  output: "standalone",
=======
=======
  output: 'standalone', // Enables standalone output for Docker deployments
>>>>>>> 79784bb (fix pipeline)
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
