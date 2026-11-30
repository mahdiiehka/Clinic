import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // اجازه‌ی دسترسی به منابع توسعه هنگام بازکردن سایت با IP شبکه
  allowedDevOrigins: ["172.19.0.1", "localhost"],
};

export default nextConfig;
