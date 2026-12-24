import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Set when the site is served from a subpath, as on GitHub Pages.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  images: { unoptimized: true },
};

export default nextConfig;
