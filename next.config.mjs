/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  experimental: {
    turbo: false,   // ✅ disable Turbopack
  },
};

export default nextConfig;
