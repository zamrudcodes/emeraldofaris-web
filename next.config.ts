import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build a fully static site into ./out so it can be served by any static
  // file server (Caddy on the home server) without a Node.js runtime.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
