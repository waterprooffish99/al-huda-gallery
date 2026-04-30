/** @type {import('next').NextConfig} */
const nextConfig = {
  // App Router is now stable in Next.js 14 - no experimental flag needed

  output: 'standalone',

  images: {
    // Updated to use remotePatterns (domains is deprecated)
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        pathname: '/**',
      },
    ],
    formats: ['image/webp', 'image/avif'],
  },

  // Removed 'output: export' to support API routes
  // Static export will be configured later if needed for specific pages
};

module.exports = nextConfig;