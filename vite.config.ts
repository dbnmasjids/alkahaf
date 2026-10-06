import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import fs from "fs";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { VitePWA } from "vite-plugin-pwa";

/**
 * Exposes the byte size of every file in `public/library`, plus e-books linked from Backblaze B2,
 * so e-book sizes never have to be typed in.
 */
const libraryFileSizes = (): Plugin => {
  const moduleId = "virtual:library-file-sizes";
  const resolvedId = `\0${moduleId}`;
  const publicDir = path.resolve(__dirname, "public");
  const ebooksFile = path.resolve(__dirname, "src/content/ebooks.json");
  const listFiles = (dir: string): string[] =>
    fs.existsSync(dir)
      ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
          const full = path.join(dir, entry.name);
          return entry.isDirectory() ? listFiles(full) : [full];
        })
      : [];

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
      const localSizes = listFiles(path.join(publicDir, "library")).map((file): [string, number] => [
        `/${path.relative(publicDir, file).split(path.sep).join("/")}`,
        fs.statSync(file).size,
      ]);
      const ebooks: { pdfFile?: string }[] = JSON.parse(fs.readFileSync(ebooksFile, "utf8"));
      const remoteUrls = ebooks.map((ebook) => ebook.pdfFile ?? "").filter((url) => /^https?:\/\//.test(url));
      const remoteSizes = (await Promise.all(remoteUrls.map(remoteSize))).filter((entry): entry is [string, number] => entry !== null);
      return `export default ${JSON.stringify(Object.fromEntries([...localSizes, ...remoteSizes]))};`;
    },
  };
};

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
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
        /** B2 uploads keep the same `/library/...` paths, so the poster and PDF rules match files on either host. */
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
