// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://valleys-best-marble.apps.grok.bot", // publish slug; domain: valleysbestmarble.com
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
