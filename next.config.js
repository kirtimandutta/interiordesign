const isGithubPages = process.env.GITHUB_PAGES === "true";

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

if (isGithubPages) {
  nextConfig.output = "export";
  nextConfig.trailingSlash = true;
  nextConfig.images = { unoptimized: true };
  nextConfig.basePath = "/interiordesign";
  nextConfig.assetPrefix = "/interiordesign";
}

module.exports = nextConfig;
