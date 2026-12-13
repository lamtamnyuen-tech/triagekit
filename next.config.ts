/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  // GitHub Pages serves project sites from /<repo>, so the base path is injected at build time.
  basePath: process.env.PAGES_BASE_PATH ?? "",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
