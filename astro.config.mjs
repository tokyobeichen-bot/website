import { defineConfig } from "astro/config";

// 域名绑定后，这里的 site 和 src/data/site.ts 里的 url 要同时改。
export default defineConfig({
  site: "https://michaelbeichenhuang.pages.dev",
  trailingSlash: "always",
  build: { format: "directory" },
  compressHTML: true,
});
