# Probal Dhali’s portfolio

A Next.js portfolio for selected computer vision, Python, systems, and web projects, with a DEV article archive.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run lint` and `npm run build` before deploying.

## Configure contact delivery

Copy `.env.example` to `.env.local` for local development. Set `EMAIL_ADDRESS` and `GMAIL_PASSKEY` to use Gmail SMTP. With Gmail unconfigured, the form can use `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID`. The site includes a direct email link for when the form is unavailable.

To share rate limits across Vercel instances, configure both Upstash Redis REST variables. Without Redis, limits are local to each running instance. The contact route uses Vercel’s forwarded client IP and shares a single bucket on local and non-Vercel servers.

## Deploy

Import the repository into Vercel as a Next.js project and add the contact settings in the project’s environment variables. Set `SITE_URL` if using a different production domain. `NEXT_PUBLIC_GTM` is optional. Preview contact delivery with the intended environment settings before releasing the site.

Edit project descriptions, case studies, and media in `utils/data/projects-data.js`. Project images live in `public/projects`. Edit the featured writing and local article summaries in `utils/articles.js`. DEV articles come from the account in `utils/data/personal-data.js`. The homepage and article archive can render when DEV is unavailable.

## Add portfolio credentials

Add a record to `utils/data/credentials.js` for each certificate or badge. Use its official title, issuer, date at the precision provided, and a stable ID. List skills supported by the credential or the issuer’s published learning outcomes. Use a public verification link and optional shareable document or image. Store public files under `public/credentials/` and link them as `/credentials/file-name.ext`.
