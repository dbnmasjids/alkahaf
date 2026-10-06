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

## Admin page

Content is managed at [/admin/](https://alkahafpublications.com/admin/) with [Sveltia CMS](https://sveltiacms.app/) (a Decap CMS successor). It edits the JSON files in `src/content/` and uploads files into `public/library/`, committing straight to `main` on GitHub. The live site changes after the next publish.

- **Sign in:** choose "Sign In Using Access Token" and follow its link to create a GitHub fine-grained token for `dbnmasjids/alkahaf` with Contents read and write. The GitHub account needs write access to the repo. "Sign In with GitHub" needs an OAuth server, which isn't set up.
- **Locally:** with `npm run dev` running, open `http://localhost:8081/admin/index.html` in Chrome or Edge and choose "Work with Local Repository". Changes are written to your files, and you commit them yourself.
- **Settings:** fields, upload folders and size limits are in `public/admin/config.yml`.
- After someone edits through the admin page, pull before working locally.

## Where things live

| Path | Contents |
| --- | --- |
| `src/content/*.json` | Articles, e-books, speakers, audio, notices and welfare projects (edited from the admin page) |
| `src/data/siteContent.ts` | Turns the content files into what the components use (ids, initials, progress, file sizes) |
| `src/data/contact.ts` | Email, phone, location and Instagram link |
| `public/library/` | PDFs, audio and notice posters served by the site |
| `public/site.webmanifest`, `public/icons/` | App install name, colours and icons |
| `public/fonts/` | Self-hosted Fraunces and Inter (declared in `src/index.css`, renamed with fixed file names so they can be preloaded) |
| `src/pwaRegister.ts`, `vite.config.ts` | Service worker registration and offline caching rules |
