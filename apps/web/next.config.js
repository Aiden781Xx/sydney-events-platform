/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@sydney-events/database', '@sydney-events/shared-types'],
};

module.exports = nextConfig;
