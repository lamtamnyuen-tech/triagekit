/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',        // 静态导出，Cloudflare Pages 需要
  trailingSlash: true,     // 推荐加上
  images: {
    unoptimized: true,     // 静态导出必须
  },
};

export default nextConfig;
