import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

// base "./" lets the same build work on GitHub Pages sub-paths and on Cloudflare Pages.
export default defineConfig({
  base: "./",
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      workbox: { globPatterns: ["**/*.{js,css,html,svg,png,woff2}"] },
      includeAssets: ["apple-touch-icon.png", "icon.svg"],
      manifest: {
        name: "Retirement Countdown",
        short_name: "Countdown",
        description: "Days, weeks and months left until retirement.",
        theme_color: "#2F5D50",
        background_color: "#EFE0C2",
        display: "standalone",
        orientation: "any",
        start_url: "./",
        scope: "./",
        icons: [
          { src: "icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "icon-512.png", sizes: "512x512", type: "image/png" },
          { src: "icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
    }),
  ],
  test: { environment: "node" },
});
