import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Absolute project root (directory that contains package.json / node_modules/next).
// Fixes Turbopack inferring ./src/app when the dev server cwd or __dirname is wrong.
const turbopackRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  turbopack: {
    root: turbopackRoot,
  },
};

export default nextConfig;
