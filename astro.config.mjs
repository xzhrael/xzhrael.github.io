import { defineConfig } from "astro/config";

export default defineConfig({
  base: process.env.PAGES_BASE || "/",
  i18n: {
    defaultLocale: "en",
    locales: ["en", "ja"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  site: "https://xzhrael.github.io",
  trailingSlash: "always",
});
