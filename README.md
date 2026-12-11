# FixSC2

Source for [fixsc2.com](https://fixsc2.com), a volunteer engineering effort for StarCraft II.

The site does three things:

1. **Ladder integrity report** (`/ladder-integrity`). A sourced record of the exploits hitting ranked play in 2026, including replay hijacking, drop hacks and streamer targeting, plus what players can do and the fixes we propose. Content lives in `src/content/ladder-integrity.js`.
2. **Co-op commanders** (`/coop`). Original commander concepts for co-op missions. Content lives in `src/content/coop.js`, and new concepts are welcome as pull requests.
3. **Volunteer opportunities** (`/opportunities`). Engineering tasks volunteers can sign up for, backed by MongoDB.

## Starfall Command

[Starfall Command](https://www.rowbose.com/starfall-command) is a deterministic 2.5D RTS built in Godot 4 by the FixSC2 team, in [`nddipiazza/robos` under `games/robos-rts`](https://github.com/nddipiazza/robos/tree/main/games/robos-rts), built to show we can build and maintain the systems StarCraft II needs fixed. **Code contributions should go to that repository.** This repository is for the website and its content.

## Updating the ladder report

Edit `src/content/ladder-integrity.js`:

- Update `lastReviewed`.
- Every exploit entry needs at least one public source (forum post, clip, article).
- Use status `Player reported` until Blizzard confirms the mechanism.

## Local development

Requires Node.js 20.9 or later.

```bash
cp .env.example .env.local   # fill in MONGODB_URI and NEXTAUTH_SECRET
npm install
npm run dev
```

For a local database:

```bash
docker run --name fixsc2-mongo -p 27017:27017 -d mongo:8
# MONGODB_URI=mongodb://localhost:27017/blizzard
```

Seed an admin user and the starter opportunities (safe to re-run, it never deletes data):

```bash
ADMIN_EMAIL=you@example.com ADMIN_PASSWORD='choose-one' npm run seed
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server on port 3000 |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm test` | Jest tests |
| `npm run seed` | Upsert admin user and starter opportunities |

## Stack

Next.js 16 (App Router), React 19, Tailwind CSS 4, NextAuth 4 (credentials, JWT sessions), MongoDB via Mongoose 9. Hosted on Vercel with MongoDB Atlas. See [DEPLOYMENT.md](DEPLOYMENT.md).

## License

MIT. StarCraft is a trademark of Blizzard Entertainment, Inc. This is a fan project and is not affiliated with or endorsed by Blizzard.
