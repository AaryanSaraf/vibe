import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
    turbopack: {
    root: __dirname, // sets the root to the current directory
  },
};

export default nextConfig;
