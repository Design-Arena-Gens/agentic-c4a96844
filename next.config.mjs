/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    turbo: {},
    typedRoutes: true,
    serverActions: {
      bodySizeLimit: '10mb'
    }
  }
};

export default nextConfig;
