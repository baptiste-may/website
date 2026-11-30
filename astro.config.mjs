import { fileURLToPath } from "node:url";

import cloudflare from "@astrojs/cloudflare";
import { satteri } from "@astrojs/markdown-satteri";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import lenis from "astro-lenis";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://may-baptiste.fr",
  trailingSlash: "never",
  adapter: cloudflare({ imageService: "compile" }),
  session: false,
  markdown: { processor: satteri({ features: { smartPunctuation: false } }) },
  vite: {
    plugins: [tailwindcss()],
    resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  },
  integrations: [
    mdx(),
    icon({
      include: {
        solar: [
          "home-outline",
          "case-minimalistic-outline",
          "telescope-outline",
          "pen-outline",
          "info-circle-outline",
          "hamburger-menu-outline",
          "home-bold",
          "case-minimalistic-bold",
          "telescope-bold",
          "pen-bold",
          "info-circle-bold",
          "letter-bold",
          "plain-2-bold",
          "share-bold",
          "magnifier-bold",
          "close-circle-bold",
          "check-circle-bold",
          "danger-circle-bold",
          "hand-shake-bold",
          "compass-bold",
          "window-frame-bold",
          "sledgehammer-bold",
          "star-bold",
          "lightbulb-bold",
          "music-note-bold",
        ],
      },
    }),
    sitemap({
      filter: (page) => !page.includes("/contact/thank-you") && !page.includes("/contact/error"),
    }),
    lenis(),
  ],
});
