/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
    images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.ifly.com.uz',
        pathname: '/**',
      },
    ],
  },
  }

export default nextConfig;
