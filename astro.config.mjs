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
    // Keystatic injects on-demand routes for its admin UI/API, which
    // requires a server adapter. Only enable it during `astro dev`;
    // the production build is fully static.
    ...(process.env.NODE_ENV === "production" ? [] : [keystatic()]),
  ],
  output: 'static',
});
