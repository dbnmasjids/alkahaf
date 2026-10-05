import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { VitePWA } from "vite-plugin-pwa";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    mode === 'development' &&
    componentTagger(),
    VitePWA({
      registerType: "autoUpdate",
      /** Registered manually from `src/pwaRegister.ts`. */
      injectRegister: null,
      /** Served from `public/site.webmanifest`. */
      manifest: false,
      workbox: {
        clientsClaim: true,
        skipWaiting: true,
        cleanupOutdatedCaches: true,
        /** index.html is never precached, so a NavigationRoute would shadow the NetworkFirst rule below. */
        navigateFallback: null,
        dontCacheBustURLsMatching: /^assets\/.+-[A-Za-z0-9_-]{8}\.(?:js|css)$/,
        /** App shell + brand only; PDFs and posters cache on demand, audio always streams. */
        globPatterns: [
          "**/*.{js,css,ico,woff2}",
          "site.webmanifest",
          "images/*.{webp,png}",
          "images/backdrop*.avif",
          "icons/icon-192.png",
          "icons/apple-touch-icon.png",
        ],
        /** Stale HTML traps installed apps on old builds; backdrop WebPs are only a fallback for browsers without AVIF; no italic text uses Latin Extended yet. */
        globIgnores: ["**/*.html", "images/backdrop*.webp", "fonts/*-ext-italic.woff2"],
        runtimeCaching: [
          {
            /** PDFs open via window.open, so file navigations must not land in the HTML cache. */
            urlPattern: ({ request, url }) =>
              request.mode === "navigate" && !/\.[a-z0-9]+$/i.test(url.pathname),
            handler: "NetworkFirst",
            options: {
              cacheName: "html-navigations",
              networkTimeoutSeconds: 3,
              expiration: { maxEntries: 4, maxAgeSeconds: 60 * 60 * 24 },
              cacheableResponse: { statuses: [200] },
              /** Every SPA route serves the same HTML, so one key lets offline deep links open. */
              plugins: [{ cacheKeyWillBeUsed: async () => "/index.html" }],
            },
          },
          {
            urlPattern: ({ url }) =>
              url.pathname.startsWith("/library/posters/") ||
              url.pathname.startsWith("/images/backdrop") ||
              url.pathname.startsWith("/fonts/"),
            handler: "StaleWhileRevalidate",
            options: {
              cacheName: "images",
              expiration: { maxEntries: 40, maxAgeSeconds: 60 * 60 * 24 * 30 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            urlPattern: ({ url }) => url.pathname.endsWith(".pdf"),
            handler: "NetworkFirst",
            options: {
              cacheName: "library-pdfs",
              expiration: { maxEntries: 12, maxAgeSeconds: 60 * 60 * 24 * 30 },
              cacheableResponse: { statuses: [200] },
            },
          },
        ],
      },
    }),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
