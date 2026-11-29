import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/* Builds one classic script, so the finished site also opens by double-clicking index.html. */
const classicScript = (): Plugin => ({
  name: "classic-script",
  apply: "build",
  transformIndexHtml: {
    order: "post",
    handler: (html) =>
      html.replace(/<script type="module" crossorigin/g, "<script defer").replace(/ crossorigin/g, ""),
  },
});

export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss(), classicScript()],
  build: {
    modulePreload: false,
    // fonts are embedded in the stylesheet so they also load from a local file
    assetsInlineLimit: (file) => (/\.woff2?$/.test(file) ? true : undefined),
    chunkSizeWarningLimit: 900,
    rolldownOptions: { output: { format: "iife", entryFileNames: "assets/app.js", assetFileNames: "assets/app[extname]" } },
  },
});
