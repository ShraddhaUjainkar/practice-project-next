import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    domains: ["cdn.pixabay.com", "loremflickr.com", "example.com"],
  },
};

export default nextConfig;
