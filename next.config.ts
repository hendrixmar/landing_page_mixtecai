import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    output: process.env.NEXT_PUBLIC_STATIC_SITE === '1' ? 'export' : 'standalone',
    images: {
        remotePatterns: [
            { protocol: 'https', hostname: 'images.pexels.com' },
        ],
    },
    serverExternalPackages: ['better-sqlite3'],
};

export default nextConfig;
