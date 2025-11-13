/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    typedRoutes: true,
  },
  transpilePackages: ["@repo/ui", "@repo/database"],
  eslint: {
    dirs: ["app", "components", "lib", "config"],
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.buyorbye.app",
      },
      {
        protocol: "https",
        hostname: "cdn.buyorbye.app",
      },
      {
        protocol: "https",
        hostname: "assets.buyorbye.app",
      },
      {
        protocol: "https",
        hostname: "logos-world.net",
      },
      {
        protocol: "https",
        hostname: "cdn.worldvectorlogo.com",
      },
    ],
  },
};

export default nextConfig;
