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

Content is managed at [/admin/](https://alkahafpublications.com/admin/) with [Sveltia CMS](https://sveltiacms.app/) (a Decap CMS successor). Text edits go to the JSON files in `src/content/`, committed straight to `main` on GitHub; the live site changes after the next publish. New PDFs, audio and posters upload to a Backblaze B2 bucket, into the same `library/...` folders the site uses. Files added before the switch stay in `public/library/`.

- **Access code:** the first screen asks for today's date as day then month (6 October is `0610`). It only keeps casual visitors out, since the code is in the page source. "Remember this device" skips it on that browser until its site data is cleared.
- **Sign in:** choose "Sign In Using Access Token" and follow its link to create a GitHub fine-grained token for `dbnmasjids/alkahaf` with Contents read and write. The GitHub account needs write access to the repo. "Sign In with GitHub" needs an OAuth server, which isn't set up.
- **Uploads:** the first upload asks for the B2 Application Key (the secret half). Sveltia keeps it in that browser only; it is never stored in the repo.
- **Locally:** with `npm run dev` running, open `http://localhost:8081/admin/index.html` in Chrome or Edge and choose "Work with Local Repository". Changes are written to your files, and you commit them yourself.
- **Settings:** fields, upload folders and size limits are in `public/admin/config.yml`.
- After someone edits through the admin page, pull before working locally.

### Backblaze B2 setup

1. The bucket must be **Public**, which needs a payment method on the Backblaze account.
2. Create an Application Key limited to the bucket with `listFiles`, `readFiles`, `writeFiles` and `deleteFiles`. Its keyID, the bucket name and the region (for example `us-east-005`, from the bucket's S3 endpoint) go under `backblaze_b2` in `public/admin/config.yml`. The bucket name is repeated on each upload field there.
3. Add a CORS rule with the [B2 command-line tool](https://www.backblaze.com/docs/cloud-storage-command-line-tools), because the web console's presets don't include the operations the CMS needs. The rule lets the admin page upload from the browser and lets the site's Download button save B2 files. Uploads still need the secret key. In PowerShell 7:

   ```powershell
   b2 account authorize   # with a key that has writeBuckets
   b2 bucket update --cors-rules '[{"corsRuleName":"site-and-cms","allowedOrigins":["*"],"allowedOperations":["s3_get","s3_head","s3_put","s3_delete"],"allowedHeaders":["*"],"exposeHeaders":["ETag","x-amz-request-id"],"maxAgeSeconds":3600}]' <bucket-name> allPublic
   ```

E-book sizes for B2 files are read at build time, so a new upload shows its size after the next publish.

## Where things live

| Path | Contents |
| --- | --- |
| `src/content/*.json` | Articles, e-books, speakers, audio, notices and welfare projects (edited from the admin page) |
| `src/data/siteContent.ts` | Turns the content files into what the components use (ids, initials, progress, file sizes) |
| `src/data/contact.ts` | Email, phone, location and Instagram link |
| `public/library/` | PDFs, audio and notice posters added before the switch to Backblaze B2 |
| `public/site.webmanifest`, `public/icons/` | App install name, colours and icons |
| `public/fonts/` | Self-hosted Fraunces and Inter (declared in `src/index.css`, renamed with fixed file names so they can be preloaded) |
| `src/pwaRegister.ts`, `vite.config.ts` | Service worker registration and offline caching rules |
