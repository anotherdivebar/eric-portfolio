import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";
import { contact } from "./src/data/profile.ts";

export default defineConfig({
  site: contact.portfolioUrl,
  integrations: [
    mdx(),
    sitemap({
      filter: (url) => !["/eden", "/kansas-electric", "/404", "/404.html"].includes(new URL(url).pathname.replace(/\/$/, "")),
      serialize: (item) => ({ ...item, url: new URL(item.url).pathname === "/" ? item.url : item.url.replace(/\/$/, "") }),
    }),
    tailwind({
      applyBaseStyles: false
    })
  ],
  markdown: {
    shikiConfig: {
      theme: "github-light"
    }
  }
});
