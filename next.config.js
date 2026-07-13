/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Windows + spaced project paths corrupt webpack pack cache (ENOENT rename / missing chunks)
  webpack: (config, { dev }) => {
    if (dev) {
      config.cache = false;
    }
    return config;
  },
};

module.exports = nextConfig;
