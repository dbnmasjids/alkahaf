# Al Kaḥaf Publications

Website for Al Kaḥaf Publications, Lusaka, Zambia: Islamic articles, ebooks, audio lectures, notices and welfare projects. Live at [alkahafpublications.org](https://alkahafpublications.org/).

Built with Vite, React, TypeScript, Tailwind CSS and shadcn/ui, and installable as a PWA (offline-capable via `vite-plugin-pwa`). PDFs, audio and posters are served from a Backblaze B2 bucket.

**[SITEMAP.md](SITEMAP.md)** maps every file in the repo, the B2 bucket layout, routes and caching.

## Development

Requires Node.js and npm.

```sh
npm install
npm run dev       # dev server on http://localhost:8080 (add -- --port 8081 for another port)
npm run build     # production build in dist/
npm run preview   # serve the production build
npm run lint
```

## Admin page

Content is managed at [/admin/](https://alkahafpublications.org/admin/) (also reached by clicking the copyright line in the footer) with [Sveltia CMS](https://sveltiacms.app/) (a Decap CMS successor). Text edits go to the JSON files in `src/content/`, committed straight to `main` on GitHub; the live site changes after the next publish. PDFs, audio and posters live in the Backblaze B2 bucket `alkahaf`, under `library/articles`, `library/ebooks`, `library/audios` and `library/posters`, and the content files link to them by full URL.

- **Editor guide:** unlisted how-to at [/admin/guide.html](https://alkahafpublications.org/admin/guide.html) (also `/admin/guide`). Linked from the admin and lock footnotes. It explains login, collections, files, and that the public site updates after a publish.
- **Access code:** the first screen asks for today's date as day then month (6 October is `0610`). It only keeps casual visitors out, since the code is in the page source. An unlock only lasts for the day the code belongs to: without "Remember until midnight" it ends when the tab closes, and with it the browser skips the code until midnight. After midnight the next day's code is needed.
- **Editor password:** after the date code, editors type the password once on that browser. They never see or paste the GitHub token. This browser then keeps them signed in until the GitHub token expires; the date code is still needed after midnight.
- **Set or change the lock (site owner only):** open the unlisted page [/admin/lock.html](https://alkahafpublications.org/admin/lock.html). After the date code, choose a password (at least 8 characters), paste the GitHub token and its expiry date, and paste the Backblaze application key (the long secret, not the key ID). That saves an encrypted copy in `public/admin/vault.json` (the live site uses it after the next publish). Use this same page when the password, token or upload key must change. Use a strong password: the encrypted file is in the public site, so a weak password can be guessed.
- **Token expiry:** a bar on the admin page warns at 14 days, again at 10 days, then in the last 7 days. Editors cannot replace the token; the site owner does that on `/admin/lock.html`. Reminder addresses are fixed in `NOTIFY_EMAILS` in `public/admin/vault.js` (`alkahafpublications@gmail.com` and `simtechx@gmail.com`). Email is not sent yet; the unused helper is `public/admin/expiry-mail.js`.
- **Uploads:** the Backblaze application key is saved on the lock page with the GitHub token. Editors who unlock with the password do not have to paste it. The secret is never stored in config.yml.
- **Vercel secrets:** on Vercel, set `ADMIN_EDITOR_PASSWORD`, `GITHUB_TOKEN`, `B2_APPLICATION_KEY`, and optionally `GITHUB_TOKEN_EXPIRES` under Project Settings → Environment Variables, then redeploy. `/api/admin-unlock` returns those keys only after the editor password matches, or when this browser is already signed in with the current GitHub token. If those variables are missing, or the site is not running on Vercel, the admin page uses `vault.json`. When the Vercel secrets are set, they take priority over `vault.json`. After changing them, redeploy so the function reads the new values.
- **Locally:** with `npm run dev` running, open `/admin/index.html` on the dev server in Chrome or Edge and choose "Work with Local Repository". Changes are written to your files, and you commit them yourself.
- **Audio:** convert lectures first at [/tools/audio-converter](https://alkahafpublications.org/tools/audio-converter) (MP3, 32 kbps, stereo, 44.1 kHz; runs in the browser, nothing is uploaded). Adding the file in Audio Lectures then fills in Title and Length.
- **Settings:** fields, upload folders and size limits are in `public/admin/config.yml`.
- After someone edits through the admin page, pull before working locally.

### Backblaze B2 setup

1. The bucket must be **Public**, which needs a payment method on the Backblaze account.
2. Create an Application Key limited to the bucket with `listFiles`, `readFiles`, `writeFiles` and `deleteFiles`. Its keyID, the bucket name and the region (`eu-central-003` for this bucket, from its S3 endpoint) go under `backblaze_b2` in `public/admin/config.yml`. The bucket name is repeated on each upload field there.
3. Add a CORS rule with the [B2 command-line tool](https://www.backblaze.com/docs/cloud-storage-command-line-tools), because the web console's presets don't include the operations the CMS needs. The rule lets the admin page upload from the browser and lets the site's Download button save B2 files. Uploads still need the secret key. In PowerShell 7:

   ```powershell
   b2 account authorize   # with a key that has writeBuckets
   b2 bucket update --cors-rules '[{"corsRuleName":"site-and-cms","allowedOrigins":["*"],"allowedOperations":["s3_get","s3_head","s3_put","s3_delete"],"allowedHeaders":["*"],"exposeHeaders":["ETag","x-amz-request-id"],"maxAgeSeconds":3600}]' <bucket-name> allPublic
   ```

E-book sizes for B2 files are read at build time, so a new upload shows its size after the next publish.

## Publishing

New or edited items need a rebuild to appear: on Lovable press Publish → Update; on Vercel, Netlify or Cloudflare Pages every commit to `main` deploys automatically. Replacing a B2 file under the same name needs no rebuild, but returning visitors may see the old copy for up to a day (the bucket tells browsers to cache files for 24 hours). Host config for each option is already in the repo (`vercel.json`, `public/_headers` + `public/_redirects`, `public/.htaccess`).
