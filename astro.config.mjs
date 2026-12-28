import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

import react from "@astrojs/react";
import markdoc from "@astrojs/markdoc";
import keystatic from '@keystatic/astro';

// https://astro.build/config
export default defineConfig({
  site: "https://yeti.wiki",
  integrations: [
    sitemap(),
    react(),
    markdoc(),

    // Keystatic only runs during local development.
    ...(process.env.NODE_ENV === "development" ? [keystatic()] : []),
  ],
  output: 'static',
});
