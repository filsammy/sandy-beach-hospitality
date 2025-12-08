/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'static.vecteezy.com',
            },
            {
                protocol: 'https',
                hostname: '**',
            },
        ],
    },
    allowedDevOrigins: ['http://192.168.0.7:56572'],
};

export default nextConfig;
