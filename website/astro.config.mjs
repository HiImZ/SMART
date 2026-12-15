// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://valley-stone-tile.apps.grok.bot",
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
