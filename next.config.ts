import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',   // 关键：导出静态 HTML
  images: {
    unoptimized: true, // 静态导出需要
  },
};

export default nextConfig;
