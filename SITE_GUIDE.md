# Site guide

Astro site for https://ikismail.github.io: portfolio, case studies and free resources from reels/shorts.

## Run it

```bash
npm install
npm run dev        # http://localhost:4321 (drafts are visible here)
npm run build      # static site in dist/ (drafts are left out)
```

## Where content lives

| What | File(s) | URL |
|---|---|---|
| Resource for a reel/short | `src/content/resources/<name>.md` | `/r/<name>` |
| Project / case study | `src/content/projects/<name>.md` (`featured: true` → case study) | `/work/<name>` |
| Profile, stats, career, skills, reviews, open source | `src/data/site.json` | home page |
| Uploaded PDFs and images | `public/uploads/` | `/uploads/<file>` |

Schemas are in `src/content.config.ts`; a wrong field fails the build with a clear message.

## Admin panel

`/admin` (on the live site). Sign in with **Sign In Using Access Token** and a GitHub fine-grained token:
repository access → only `ikismail/ikismail.github.io`, permission **Contents: Read and write**.
Every Publish is a commit to `master`; GitHub Actions rebuilds and the change is live in about 1–2 minutes.

Locally, open `http://localhost:4321/admin/index.html` in Chrome or Edge and choose **Work with Local Repository**
to edit files on disk without a token.

## Deploy

`.github/workflows/deploy.yml` builds and publishes on every push to `master`.
One-time setting: repo **Settings → Pages → Source: GitHub Actions**.
