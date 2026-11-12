import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site: `next build` writes plain HTML/CSS/JS to `out/`,
  // which Vercel, Cloudflare Pages or any static host can serve for free.
  output: "export",
  // The default image optimizer needs a server; screenshots are served as-is.
  // Export them as compressed WebP/AVIF before adding to /public/projects.
  images: { unoptimized: true },
  reactStrictMode: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
