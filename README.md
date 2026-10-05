# Al Kaḥaf Publications

Website for Al Kaḥaf Publications, Lusaka, Zambia: Islamic articles, ebooks, audio lectures, notices and welfare projects. Live at [alkahafpublications.com](https://alkahafpublications.com/).

Built with Vite, React, TypeScript, Tailwind CSS and shadcn/ui, and installable as a PWA (offline-capable via `vite-plugin-pwa`).

## Development

Requires Node.js and npm.

```sh
npm install
npm run dev       # dev server
npm run build     # production build in dist/
npm run preview   # serve the production build
npm run lint
```

## Where things live

| Path | Contents |
| --- | --- |
| `src/data/siteContent.ts` | Articles, ebooks, audio, notices and welfare projects |
| `src/data/contact.ts` | Email, phone, location and Instagram link |
| `public/library/` | PDFs, audio and notice posters served by the site |
| `public/site.webmanifest`, `public/icons/` | App install name, colours and icons |
| `public/fonts/` | Self-hosted Fraunces and Inter (declared in `src/index.css`, renamed with fixed file names so they can be preloaded) |
| `src/pwaRegister.ts`, `vite.config.ts` | Service worker registration and offline caching rules |
