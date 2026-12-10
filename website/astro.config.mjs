// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://el-mencho-stoneworks.example",
  trailingSlash: "always",
  compressHTML: true,
  build: {
    inlineStylesheets: "auto",
  },
  vite: {
    resolve: {
      alias: {
        "@site": new URL("./site.config.ts", import.meta.url).pathname,
      },
    },
  },
});
