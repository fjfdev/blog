import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // The site is a single static page: export plain HTML/CSS/JS to /out.
  output: 'export',
  images: { unoptimized: true },
};

export default nextConfig;
