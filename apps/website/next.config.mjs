import fs from "node:fs";
import path from "node:path";
import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

// In the repo, the website is a pnpm-workspace member (apps/website/): packages
// resolve through the root .pnpm store, so Next's roots must point at the repo
// root (two levels up) or the Turbopack build refuses to compile ("couldn't find
// next/package.json from the project directory"). In the Docker image the build
// context is ./website alone (no parent workspace), where the app dir itself is
// the root — and the standalone output layout the Dockerfile expects depends on that.
const workspaceRoot = path.join(import.meta.dirname, "..", "..");
const root = fs.existsSync(path.join(workspaceRoot, "pnpm-workspace.yaml"))
  ? workspaceRoot
  : import.meta.dirname;

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  // Emit a self-contained server (.next/standalone + server.js) so the Docker
  // image can run `node server.js` without node_modules. Required by Dockerfile.
  output: "standalone",
  outputFileTracingRoot: root,
  turbopack: { root },
  // The comparison page moved into the article registry at /features/compare.
  async redirects() {
    return [
      { source: "/compare", destination: "/features/compare", permanent: true },
    ];
  },
};

export default withMDX(config);
