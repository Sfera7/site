/** @type {import('next').NextConfig} */
// basePath vem SOMENTE do CI (workflow deploy.yml define NEXT_PUBLIC_BASE_PATH=/site).
// No `next dev` a variável não existe, então o site responde em / normalmente.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig = {
  output: 'export',
  reactStrictMode: true,
  basePath,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  images: {
    unoptimized: true,
  },
  eslint: {
    ignoreDuringBuilds: false,
  },
};

module.exports = nextConfig;
