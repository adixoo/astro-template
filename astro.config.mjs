// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

import react from "@astrojs/react";

import compressor from "astro-compressor";

import sitemap from "@astrojs/sitemap";
import robotsTxt from "astro-robots-txt";

// const siteConfig = {
//   disableIndexing: true
// };

const robotsConfig = {
  policy: [
    {
      userAgent: "*",
      // The next line enables or disables the crawling on the `robots.txt` level
      // disallow: siteConfig.disableIndexing ? "/" : ""
      allow: ["/", "/about", "/posts", "/posts/*"]
    }
  ]
};

// https://astro.build/config
export default defineConfig({
  site: "https://example.com",
  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [
    react(),
    compressor({ gzip: { level: 6 }, brotli: { chunkSize: 16 * 512 } }),
    sitemap(),
    robotsTxt(robotsConfig)
  ]
});
