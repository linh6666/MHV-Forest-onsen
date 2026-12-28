import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Nút Next.js (chỉ có khi chạy dev) mặc định ở góc dưới trái, che mất loa đọc */
  devIndicators: { position: "top-right" },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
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
