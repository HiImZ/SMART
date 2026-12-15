// @ts-check
import { defineConfig } from "astro/config";

// Set BASE via env for GitHub Pages builds; default root for local/tunnel demos.
const base = process.env.PUBLIC_BASE || "/";

export default defineConfig({
  site: process.env.PUBLIC_SITE || "https://hiimz.github.io",
  base,
  trailingSlash: "always",
  compressHTML: true,
  build: {
    inlineStylesheets: "auto",
  },
});
