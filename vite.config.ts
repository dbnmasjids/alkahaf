import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import fs from "fs";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { VitePWA } from "vite-plugin-pwa";

/**
 * Reads the byte size of every e-book PDF on Backblaze B2 at build time (HEAD requests),
 * so e-book sizes never have to be typed in.
 */
const libraryFileSizes = (): Plugin => {
  const moduleId = "virtual:library-file-sizes";
  const resolvedId = `\0${moduleId}`;
  const ebooksFile = path.resolve(__dirname, "src/content/ebooks.json");

  /** A size that can't be read is left out, and the e-book card simply shows no size. */
  const remoteSize = async (url: string): Promise<[string, number] | null> => {
    try {
      const response = await fetch(url, { method: "HEAD", signal: AbortSignal.timeout(8000) });
      const length = Number(response.headers.get("content-length"));
      return response.ok && length > 0 ? [url, length] : null;
    } catch {
      return null;
    }
  };

  return {
    name: "library-file-sizes",
    resolveId: (id) => (id === moduleId ? resolvedId : undefined),
    async load(id) {
      if (id !== resolvedId) return;
      this.addWatchFile(ebooksFile);
      const ebooks: { pdfFile?: string }[] = JSON.parse(fs.readFileSync(ebooksFile, "utf8"));
      const urls = ebooks.map((ebook) => ebook.pdfFile ?? "").filter((url) => /^https?:\/\//.test(url));
      const sizes = (await Promise.all(urls.map(remoteSize))).filter((entry): entry is [string, number] => entry !== null);
      return `export default ${JSON.stringify(Object.fromEntries(sizes))};`;
    },
  };
};

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  /** Pre-bundling breaks ffmpeg.wasm's `new URL("./worker.js", import.meta.url)` worker. */
  optimizeDeps: { exclude: ["@ffmpeg/ffmpeg", "@ffmpeg/util"] },
  plugins: [
    react(),
    libraryFileSizes(),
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
        /** App shell + brand only; PDFs cache on demand, audio always streams, and Backblaze posters use the browser cache. */
        globPatterns: [
          "**/*.{js,css,ico,woff2}",
          "site.webmanifest",
          "images/*.{webp,png}",
          "images/backdrop*.avif",
          "icons/icon-192.png",
          "icons/apple-touch-icon.png",
        ],
        /** Stale HTML traps installed apps on old builds; backdrop WebPs are only a fallback for browsers without AVIF; no italic text uses Latin Extended yet. */
        globIgnores: ["**/*.html", "admin/**", "images/backdrop*.webp", "fonts/*-ext-italic.woff2"],
        /** Function matchers also see cross-origin URLs, so the PDF rule covers files on B2 (`/library/...`). */
        runtimeCaching: [
          {
            /** PDFs open via window.open and the admin page is its own HTML, so neither may land in the app's HTML cache. */
            urlPattern: ({ request, url }) =>
              request.mode === "navigate" &&
              !/\.[a-z0-9]+$/i.test(url.pathname) &&
              !url.pathname.startsWith("/admin"),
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
            /** Backblaze posters stay out of this cache. A copy stored from a request without CORS has no Access-Control-Allow-Origin header, and serving it to a later CORS image request makes that poster fail. */
            urlPattern: ({ url, sameOrigin }) =>
              sameOrigin &&
              (url.pathname.startsWith("/images/backdrop") || url.pathname.startsWith("/fonts/")),
            handler: "StaleWhileRevalidate",
            options: {
              cacheName: "static-images",
              expiration: { maxEntries: 40, maxAgeSeconds: 60 * 60 * 24 * 30 },
              cacheableResponse: { statuses: [200] },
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
