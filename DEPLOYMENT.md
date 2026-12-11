# Deployment

Production runs on **Vercel** with a **MongoDB Atlas** database.

## Bringing the site back after inactivity

Both services suspend idle free-tier resources:

- **MongoDB Atlas** pauses free (M0) clusters after a long period with no connections. In the Atlas console, open the project, find the paused cluster and click **Resume**. If the cluster was deleted, create a new M0 cluster, create a database user, allow network access from `0.0.0.0/0` (Vercel uses dynamic IPs), and copy the new connection string.
- **Vercel** keeps the project but the last deployment may be stale or failing. Redeploy from the dashboard or push to `main`.

Then:

1. In Vercel, open **Project Settings > Environment Variables** and confirm:
   - `MONGODB_URI` (the Atlas connection string, with the database name, for example `/blizzard`)
   - `NEXTAUTH_URL` = `https://fixsc2.com`
   - `NEXTAUTH_SECRET` (any long random string; `openssl rand -base64 32`)
   - `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` and `RECAPTCHA_SECRET_KEY`, or `ENABLE_RECAPTCHA=false`
   - Optional: `NEXT_PUBLIC_STARFALL_GITHUB_URL`
2. In **Project Settings > General**, set the Node.js version to 22.x (Next.js 16 needs 20.9 or later).
3. Redeploy.
4. Check `https://fixsc2.com/api/health`. It returns `{"status":"ok","database":"up"}` when the database is reachable and HTTP 503 otherwise.
5. Seed starter data if the database is new: `ADMIN_EMAIL=... ADMIN_PASSWORD=... MONGODB_URI=... npm run seed`.

## Keeping it awake

`vercel.json` schedules a daily Vercel Cron request to `/api/health`. That opens a database connection every day, so Atlas sees regular activity and does not pause the cluster. Cron jobs run only on production deployments.

## Custom domain

In Vercel, **Project Settings > Domains**, add `fixsc2.com` and `www.fixsc2.com` and follow the DNS instructions.

## Self-hosting with Docker

```bash
docker compose up --build
```

This starts the app on port 3000 and a local MongoDB. Change `NEXTAUTH_SECRET` in `docker-compose.yml` first.
