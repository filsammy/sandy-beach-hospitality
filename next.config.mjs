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
                hostname: 'www.sandybeachhospitality.com',
            },
            {
                protocol: 'https',
                hostname: 'picsum.photos',
            },
            {
                protocol: 'https',
                hostname: '**', // Keep wildcard as backup if needed, or remove if confident
            },
        ],
    },
    allowedDevOrigins: ['http://192.168.0.7:56572'],
};

export default nextConfig;
