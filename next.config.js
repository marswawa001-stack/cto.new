/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    optimizePackageImports: ['@tailwindcss/typography'],
  },
  images: {
    domains: [],
  },
};

module.exports = nextConfig;
