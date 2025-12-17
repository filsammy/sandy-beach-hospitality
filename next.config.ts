import type { NextConfig } from "next";

const nextConfig: NextConfig = {
<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
  /* config options here */
  output: "standalone",
=======
=======
  output: 'standalone', // Enables standalone output for Docker deployments
>>>>>>> 79784bb (fix pipeline)
=======
  output: 'standalone', // Enables standalone output for Docker deployments
>>>>>>> 91ed2cb030dd405ca2c09a8a7816e768b6cfe3a0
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
