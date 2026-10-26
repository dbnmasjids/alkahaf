# Repository map

A file-by-file guide to the Al Kaḥaf Publications site: what each file does, where content and media live, and how they reach the live site. For setup and day-to-day commands, see [README.md](README.md).

## How it fits together

```text
             /admin/  (Sveltia CMS, static page in public/admin/)
              │                              │
   text saves │ commit to GitHub             │ file uploads (PDF, MP3, posters)
              ▼                              ▼
   src/content/*.json            Backblaze B2 bucket "alkahaf"
   (titles, descriptions,        library/articles/  library/ebooks/
    links to B2 files)           library/audios/    library/posters/
              │                              ▲
              │ imported at build time       │ linked by full URL; fetched
              ▼                              │ by visitors' browsers
   src/data/siteContent.ts ──► React pages ──┘
              │
              ▼
   npm run build ──► dist/ ──► host (Lovable now; Vercel, Netlify or Cloudflare Pages ready)
```

- **Text and lists** (titles, descriptions, order, which items exist) live in `src/content/*.json` in this repo. A change only appears on the site after a new build and deploy.
- **Files** (PDFs, audio, poster images) live in Backblaze B2. The JSON files store their full public URL. Replacing a B2 file under the same name shows up without a deploy.
- **Stack:** Vite 5, React 18, TypeScript, Tailwind CSS 3, shadcn/ui (Radix), React Router 6, `vite-plugin-pwa` (Workbox).

## Routes

| URL | Page file | Contents |
| --- | --- | --- |
| `/` | `src/pages/Index.tsx` | Hero, library summary cards, notices carousel, newsletter, counters, footer |
| `/islamic-insights` | `src/pages/IslamicInsights.tsx` | Articles and e-books (PDFs) |
| `/audio-library` | `src/pages/AudioLibrary.tsx` | Speakers and audio lectures |
| `/welfare-projects` | `src/pages/WelfareProjects.tsx` | Welfare projects with progress bars |
| `/notices` | `src/pages/Notices.tsx` | Notices carousel on its own page |
| `/admin/` | `public/admin/index.html` | Admin page (not part of the React app) |
| `/admin/guide.html` | `public/admin/guide.html` | Unlisted editor guide: how to log on and use the CMS (not in the public menu) |
| `/admin/lock.html` | `public/admin/lock.html` | Unlisted content-manager page: set or change the GitHub token and editor password |
| `/tools/audio-converter` | `src/pages/AudioConverter.tsx` | Admin tool (unlisted, `noindex`): converts any audio or video file to MP3, 32 kbps, stereo, 44.1 kHz in the browser. Linked from the Audio file hint in the admin page |
| anything else | `src/pages/NotFound.tsx` | 404 page, marked `noindex` |

The homepage loads with the app; the other pages are split into their own chunks and prefetched on hover and when the browser is idle (`src/lib/prefetch.ts`). The footer copyright line links to `/admin/`.

## Top-level files

| File | Purpose |
| --- | --- |
| `README.md` | Setup, commands, admin page and B2 setup |
| `SITEMAP.md` | This file |
| `package.json`, `package-lock.json` | Dependencies and scripts (`dev`, `build`, `build:dev`, `preview`, `lint`) |
| `index.html` | HTML shell: homepage title, description, canonical URL, social tags, Organization / WebSite / WebPage structured data (JSON-LD) for Google, font and backdrop preloads, theme colour |
| `vite.config.ts` | Dev server, `@` → `src` alias, Lovable tagger (dev only), PWA and offline caching rules, and the `virtual:library-file-sizes` plugin that reads e-book PDF sizes from B2 at build time |
| `tailwind.config.ts` | Theme colours (navy, gold, section colours), fonts, and the custom animations (`ken-burns`, `tracking-in`, `draw-line`, `intro-logo`, `sheen`, `nudge`) |
| `postcss.config.js` | Tailwind + Autoprefixer |
| `eslint.config.js` | Lint rules (TypeScript, React Hooks, React Refresh) |
| `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json` | TypeScript settings for the app and for `vite.config.ts` |
| `components.json` | shadcn/ui generator settings |
| `vercel.json` | Vercel: build output, cache and security headers, SPA rewrite |
| `.gitignore` | Ignores `node_modules`, `dist`, `.env` and `.env.*` |
| `.env` (not committed) | Local B2 keys for scripts; see [Backblaze B2](#backblaze-b2) |

## `public/` (copied as-is into the build)

| Path | Purpose |
| --- | --- |
| `admin/index.html` | Admin gate: cave backdrop, grid-line effects, a date access code (today as DDMM), then the editor password that unlocks the GitHub token and Backblaze upload key. Once both are done it loads Sveltia CMS (pinned `@sveltia/cms@0.252` from unpkg). The date unlock is saved as today's date (`alkahaf:admin-gate`, in `sessionStorage`, or `localStorage` with "Remember until midnight") and only counts on that date, so the code is asked again after midnight. The GitHub token is stored by Sveltia as `sveltia-cms.user` until it expires; the Backblaze key is written to `sveltia-cms.prefs` so the file picker does not ask for it. A notice bar appears at 14 days, 10 days, then in the last 7 days (no replace button). It also restyles Sveltia's own sign-in screen and token dialog to match (CSS keyed to Sveltia 0.252's markup; re-check when the CMS version changes). The footnote links to the editor guide |
| `admin/guide.html` | Unlisted how-to for editors: log on with the date code and password, use collections, upload files, and when the public site updates after a publish. Same cave look as the other admin pages; not behind the date code so it can explain login. Linked from the admin and lock footnotes |
| `admin/lock.html` | Unlisted content-manager page. After the same date code, the site owner sets the editor password, GitHub token, expiry date, and Backblaze application key. Editors never see this page |
| `admin/gate.css` | Shared look for the admin gate and the content-manager page |
| `admin/gate.js` | Shared date-code helpers, password eye icons, and cursor glow |
| `admin/vault.js` | Encrypts the GitHub token and Backblaze key with the editor password (PBKDF2 + AES-GCM), reads `vault.json`, and can commit an updated lock to GitHub. Also writes `sveltia-cms.user` and `sveltia-cms.prefs` so Sveltia opens already signed in and can upload. The token expiry date and locked reminder list (`NOTIFY_EMAILS`) are stored as plain fields beside the ciphertext |
| `admin/expiry-mail.js` | Unused email helper for a later token-expiry mail. Not loaded by the admin page |
| `admin/vault.json` | Encrypted GitHub token and Backblaze key (no plaintext), plus `expires` (YYYY-MM-DD). Created by the site owner on `/admin/lock.html`; missing until then |
| `admin/audio-autofill.js` | Loaded with the CMS. In the Audio Lectures editor, a new audio file (uploaded or picked from B2) fills in Length from its duration and, if Title is empty, Title from the MP3/M4A title tag or the file name. Relies on Sveltia's `[data-key-path]` field markup, so re-check it when the pinned CMS version changes |
| `admin/config.yml` | CMS settings: GitHub backend (`dbnmasjids/alkahaf`, `main`), B2 media library, and one collection per JSON file, with the fields, hints and upload size limits |
| `fonts/` | Self-hosted Fraunces (headings) and Inter (body), Latin and Latin Extended (for "ḥ"), with their OFL licences |
| `icons/` | App and search icons: 48 and 96 (Google favicon, multiples of 48px, square), 192, 512, 512 maskable, Apple 180 |
| `images/backdrop*.avif/.webp` | Cave photo behind every page (mobile and desktop sizes; AVIF with WebP fallback) |
| `images/logo.webp` | Logo used in the hero, navigation, intro and footer |
| `images/audio-art.webp` | Microphone watermark on audio cards |
| `images/favicon.png`, `favicon.ico` | Square tab icons (48×48 PNG and ICO). Google Search uses these plus `/icons/icon-48.png` and `/icons/icon-192.png` from the homepage |
| `images/og-image.jpg` | 1200×630 preview image for Google, WhatsApp and social links |
| `site.webmanifest` | App install name, colours and icons |
| `robots.txt` | Allows everything except `/admin/` and `/tools/`, and points to `sitemap.xml` |
| `sitemap.xml` | The five public pages for search engines, with `lastmod` dates; add a line here when a new public page is added, and bump `lastmod` after big content updates |
| `_headers`, `_redirects` | Netlify / Cloudflare Pages: cache and security headers, SPA fallback |
| `.htaccess` | Apache hosts: SPA fallback, cache and security headers |

## `src/`

### Entry and app shell

| File | Purpose |
| --- | --- |
| `main.tsx` | Mounts React; imports global CSS and the service-worker register |
| `App.tsx` | Router, lazy pages, idle prefetch, `/admin`, `/admin/lock` and `/admin/guide` redirects, global widgets (skip link, scroll manager, install button, update toast) |
| `index.css` | Tailwind layers, `@font-face`, colour variables, utilities (`.eyebrow`, `.bg-cave`, `.shadow-elegant`, `.shadow-hover`, `.bg-gradient-accent`) |
| `vite-env.d.ts` | Types for Vite, the PWA module and `virtual:library-file-sizes` |

### `content/`: edited from the admin page

Each file is a JSON array, and each array order is the order shown on the site.

| File | Admin collection | Fields | B2 folder for its files |
| --- | --- | --- | --- |
| `articles.json` | Articles | `title`, `pdfFile`, `excerpt`, `category`, `readMinutes?`, `publishDate?`, `author?` | `library/articles/` |
| `ebooks.json` | E-books | `title`, `pdfFile`, `description`, `category`, `pages?`, `author?` | `library/ebooks/` |
| `audio.json` | Audio Lectures | `title`, `speaker` (must match a speaker name), `audioFileUrl?`, `duration`, `topic` (labelled "Theme" in the admin), `description` | `library/audios/` |
| `speakers.json` | Speakers | `name`, `specialty`, `color?` (`slate`, `stone`, `neutral`, `gray`, `zinc`) | none |
| `notices.json` | Notices & Posters | `title`, `poster_url`, `description?`, `source?`, `notice_type`, `event_date?`, `is_active` | `library/posters/` |
| `welfare.json` | Welfare Projects | `title`, `description`, `location`, `raised`, `target`, `supporters` | none |

#### Content rules

- **Welfare amounts are US dollars ($), never Zambian kwacha (K).** `raised` and `target` are whole dollars (for example `18000`). The site always shows them with `$`, including the homepage "Raised" total. This is a deliberate decision, so keep it when editing content or code.
- The welfare figures in `welfare.json` are placeholders until up-to-date numbers arrive. Admins add, edit, reorder and remove projects and amounts under **Welfare Projects** on the admin page; no code change is needed.
- The homepage "Visits" counter is hard-coded to `1000` (shown as "1K+") in `totalVisits` in `src/data/siteContent.ts`. It is not tracked automatically.

### `data/`: turning content into what components use

| File | Purpose |
| --- | --- |
| `siteContent.ts` | Imports every content file and derives ids, speaker initials and colours, reading time, e-book file sizes, welfare progress (amounts in US$), and the homepage stats. `totalVisits` (the "Visits" counter, currently `1000`) is typed in here by hand |
| `contact.ts` | Email, phone, location and Instagram link, used by the footer, modals, newsletter and welfare buttons |
| `sections.ts` | The four section links (Library, Audio, Welfare, Notices) used by section pages and the 404 page |
| `assets.ts` | Paths of the logo and audio watermark images |

### `pages/`

| File | Purpose |
| --- | --- |
| `Index.tsx` | Homepage: intro curtain (first visit per session), hero, summary cards, notices, newsletter, counters, footer |
| `IslamicInsights.tsx`, `AudioLibrary.tsx`, `WelfareProjects.tsx`, `Notices.tsx` | Thin wrappers that put a section component inside `SectionPageLayout` |
| `NotFound.tsx` | 404 page with section links |
| `AudioConverter.tsx` | Audio converter page: pick or drop a file, optional title and speaker tags, progress with Cancel, preview and Download MP3 |

### `components/`

| Folder / file | Purpose |
| --- | --- |
| **`layout/`** | Pieces shared across pages |
| `Navigation.tsx` | Homepage top bar (dark over the cave photo) |
| `Footer.tsx` | Footer: brand, quick links, contact cards, About / Guide / Sitemap buttons, copyright line (links to `/admin/`) |
| `FooterModals.tsx` | About, Site Guide and Sitemap popups (loaded on first click) |
| `SectionPageLayout.tsx` | Frame for section pages: header, section tabs, frosted content panel, back-to-home button |
| `PageBackdrop.tsx` | Fixed cave photo behind a page, optional tint and slow zoom |
| `BackToTop.tsx` | Gold back-to-top button; nudges when you reach the bottom |
| `ScrollManager.tsx` | Scrolls new pages to the top or to `#section`, and restores the position on back/forward |
| `SkipLink.tsx` | Keyboard "Skip to content" link |
| `LoadingSpinner.tsx` | Thin gold bar while a lazy page loads on a cold visit |
| `ErrorBoundary.tsx` | Error screen; reloads once when a deploy has replaced old code chunks |
| **`home/`** | Homepage-only sections |
| `CinematicIntro.tsx` | Logo curtain that opens on the first homepage visit per session |
| `HeroSection.tsx` | Logo, title, tagline and main links |
| `SummaryCard.tsx` | The three "Explore Our Resources" cards |
| `NewsletterSection.tsx` | Newsletter form; opens the visitor's email app (there is no mailing-list backend) |
| `CounterSection.tsx` | Animated "Our Library in Numbers" counters |
| **`library/`** | Islamic Insights page |
| `ArticlesPublications.tsx` | Search, Articles / Publications tabs (with match counts while searching) and the PDF dialog state. Search matches every word against title, author, category and description, ignoring accents, and switches tab when only the other tab has matches |
| `LibrarySearch.tsx` | The search box (clear button, Escape to clear, result count read out to screen readers) |
| `ArticlesTab.tsx` | Article cards; "Read Article" opens the PDF dialog |
| `PublicationsTab.tsx` | E-book cards; "Preview" opens the PDF straight in a new tab, "Download" saves it |
| `ContentCard.tsx` | Shared card layout (category, number, title, description, meta, buttons) |
| `PDFViewer.tsx` | Frosted dialog for articles: open the PDF in a new tab or download it |
| **`shared/`** | `DownloadButton.tsx`: download button with a "Downloading…" state while the file is fetched from B2 (e-books, articles, audio) |
| **`audio/`** | Audio Library page |
| `AudioSection.tsx` | Speakers / Tracks tabs; keeps track of the selected speaker and which track is playing |
| `SpeakersTab.tsx` | Speaker cards with lecture counts |
| `TracksTab.tsx` | Track list, plus the colour theme for each speaker |
| `AudioPlayer.tsx` | One track: play/pause, seek bar (mouse and keyboard), time display, download button |
| `AudioWave.tsx` | Small animated bars while playing |
| `CardWatermark.tsx` | Faded microphone art behind audio cards |
| **`notices/`** | `NoticesSection.tsx` (carousel: auto-advances only while visible and not hovered, and preloads neighbouring posters) and `NoticePosterDialog.tsx` (full-size poster) |
| **`welfare/`** | `WelfareSection.tsx`: grid/list view, progress bars, "Support this project" email links |
| **`pwa/`** | `PwaInstallFab.tsx` (homepage install button and reminder schedule), `PwaInstallCard.tsx` (install instructions popup) and `PwaUpdateToast.tsx` ("Updating to the latest version" pill) |
| **`ui/`** | shadcn/ui primitives in use: `button`, `badge`, `card`, `dialog`, `input`, `tabs` |

### `hooks/`

| File | Purpose |
| --- | --- |
| `usePageMeta.ts` | Sets each page's title ("Audio Library – Al Kaḥaf Publications"), meta description, canonical link, og/twitter tags and page JSON-LD; used by `pages/Index.tsx` and `SectionPageLayout` (pages pass `description`). `index.html` starts with the homepage canonical; this hook replaces it after each route |
| `usePwaInstall.ts` | Install prompt state: visit counting, reminder schedule (visits 1 and 5, then every 5), snooze and opt-out |

### `lib/`

| File | Purpose |
| --- | --- |
| `prefetch.ts` | Lazy page loaders, hover prefetch, and idle prefetch of the other routes and homepage popups |
| `files.ts` | Open a file in a new tab, or download it. B2 files are fetched as a blob first (bypassing the browser cache), because browsers ignore `download` on links to another site |
| `convertAudio.ts` | ffmpeg.wasm conversion for the audio converter. The engine (`@ffmpeg/core`, about 31 MB) loads from unpkg the first time it is used, never on public pages |
| `pwaRegister.ts` | Registers the service worker, checks for updates every 60 seconds and when the tab regains focus, applies new builds automatically, and recovers from missing code chunks after a deploy |
| `styles.ts` | Shared class strings: `goldGlowButton`, `premiumCard`, `cardAccentLine` |
| `intro.ts` | Decides whether the homepage intro plays (once per session, never with reduced motion, never for search crawlers) |
| `seo.ts` | Site URL, homepage title and description, and per-page JSON-LD (WebPage/CollectionPage, breadcrumbs, lists of articles, e-books, lectures, notices and welfare projects) |
| `motion.ts` | `prefersReducedMotion()` |
| `navMemory.ts` | Remembers scroll position and origin page per history entry |
| `utils.ts` | `cn()`, which merges Tailwind classes |
| `button-variants.ts`, `badge-variants.ts` | shadcn style variants (kept separate from the components for React Refresh) |

## Backblaze B2

| Setting | Value |
| --- | --- |
| Bucket | `alkahaf` (public, Object Lock off, keeps every file version) |
| Region | `eu-central-003` |
| Public URL | `https://alkahaf.s3.eu-central-003.backblazeb2.com/<path>` |
| CMS key | Application key `alkahaf-cms`, limited to this bucket (list, read, write, delete). Its key ID is in `public/admin/config.yml`; the secret half is saved on `/admin/lock.html` (encrypted in `vault.json`) and never committed in plaintext |
| CORS | One rule (`s3_get`, `s3_head`, `s3_put`, `s3_delete`, any origin), so the admin page can upload and the site's Download button can fetch files |
| Browser caching | Bucket info `Cache-Control: public, max-age=86400`, so every file is cached by browsers for one day. A file replaced under the same name can take up to a day to show for returning visitors (upload under a new name to show it at once). Set with `b2_update_bucket` using the admin key |

Folder layout in the bucket:

```text
alkahaf/
└── library/
    ├── articles/   article PDFs     (up to 40 MB each)
    ├── ebooks/     e-book PDFs      (up to 40 MB each)
    ├── audios/     MP3 / M4A        (up to 95 MB each)
    └── posters/    notice posters   (converted to WebP, max 1440×2160)
```

The CMS slugifies file names on upload (for example `Huqooq ul Quran.pdf` becomes `huqooq-ul-quran.pdf`).

`.env` (git-ignored, local only) holds `B2_BUCKET`, `B2_REGION`, `B2_APPLICATION_KEY_ID` / `B2_APPLICATION_KEY` (the limited CMS key) and `B2_ADMIN_KEY_ID` / `B2_ADMIN_KEY` (the all-access key, for bucket settings only; never enter it in the admin page).

## Caching and offline (PWA)

Configured in `vite.config.ts` and applied by `src/lib/pwaRegister.ts`:

- **Precached on install:** JS, CSS, fonts, logo, icons and AVIF backdrops.
- **HTML:** network first, with a 3-second timeout before the cached copy is used; never precached, so installed apps don't get stuck on old builds.
- **Posters and backdrops:** stale-while-revalidate for 30 days (cache `images-cors`), so a replaced poster shows from the second visit.
- **Posters load with CORS** (`posterImageProps` in `src/lib/files.ts`). B2 sends no `Vary: Origin` on plain requests, so a plain cached copy would blank the admin page's poster thumbnails. If a plain copy is already cached, the image retries without CORS.
- **PDFs:** network first, falling back to the cache when offline (last 12, 30 days).
- **Audio:** always streamed, never cached.
- **New deploys:** detected within a minute; the page shows the update pill and reloads itself.

Browser storage keys: `alkahaf-intro-seen` (session), `alkahaf:chunk-reload-at` (session), `alkahaf:pwa-install-*` (local), `alkahaf:admin-gate` (session or local).

## Pending

- **Newsletter (waiting on Resend):** `src/components/home/NewsletterSection.tsx` promises "We respect your privacy. Unsubscribe at any time.", but there is no mailing list behind it. Subscribe only opens the visitor's own email app with a pre-filled request to `alkahafpublications@gmail.com`. Once a [Resend](https://resend.com/) account is linked, make Subscribe add the address to a Resend audience (through a small serverless function, so the API key never reaches the browser) and keep the unsubscribe promise. If that falls through, reword the line instead.

## Where to change things

| To change… | Edit |
| --- | --- |
| Articles, e-books, audio, speakers, notices, welfare projects and amounts (US$) | The admin page, or `src/content/*.json` |
| Contact details | `src/data/contact.ts` |
| "Visits" counter | `totalVisits` in `src/data/siteContent.ts` |
| Admin fields, upload folders and size limits | `public/admin/config.yml` |
| Admin access-code screen | `public/admin/index.html` |
| GitHub token and editor password | `public/admin/lock.html` |
| Colours | `src/index.css` (variables) and `tailwind.config.ts` |
| SEO and social preview text | `index.html` (site-wide defaults, structured data); `src/lib/seo.ts`; per-page descriptions in each `pages/*.tsx` |
| App name and icons | `public/site.webmanifest`, `public/icons/` |
| Offline caching | `workbox` in `vite.config.ts` |
| Cache or security headers | `vercel.json`, `public/_headers` and `public/.htaccess` (one per host type; keep them in step). No `X-Frame-Options` or CSP on purpose: they would block the Lovable editor preview and the CMS script from unpkg |
