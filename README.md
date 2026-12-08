# DIEHARD on Netlify

How well do you really know your NBA team? This folder is the whole site, ready for Netlify.

```
public/            the site itself (index.html, bank.js, thumb.png)
netlify/functions/ the shared fan record (rarity stats, scores, flags)
netlify/lib/       helpers the functions share
netlify.toml       Netlify settings
package.json       one dependency: @netlify/blobs
```

Answers from every player get pooled per team in Netlify Blobs. That pool is what makes rare answers score higher and puts each person's percentile on their card. Netlify includes Blobs with the site, so there's no database to set up.

## Deploy (pick one)

**A. GitHub (recommended, redeploys on every push)**
1. Put this folder in a new GitHub repo.
2. In Netlify, go to Add new site, then Import an existing project, and pick the repo.
3. The settings come from `netlify.toml`, so leave the build command empty and click Deploy.

**B. Netlify CLI**
```
npm install
npx netlify-cli login
npx netlify-cli deploy --prod
```
The first time, choose "Create & configure a new site".

Drag-and-drop (Netlify Drop) uploads the page but **not** the functions, so the shared stats won't work that way. Use A or B.

## After the first deploy

1. **Flag review key.** In Site configuration, open Environment variables and add `FLAGS_KEY` with any long random string. Redeploy. Flagged answers are then at
   `https://YOUR-DOMAIN/api/flags?key=YOUR_FLAGS_KEY`
2. **Custom domain.** In Domain management, choose Add a domain and follow the DNS steps. Netlify adds HTTPS on its own.
3. **Link previews.** Once the domain is final, change `content="/thumb.png"` in `public/index.html` to the full URL (`https://YOUR-DOMAIN/thumb.png`). Some apps, like iMessage and X, only show the preview image with a full URL.

## API

| Route | What it does |
|---|---|
| `GET /api/stats?team=GSW` | Per-question answer counts and score list for one team |
| `POST /api/attempt` | Adds a finished quiz to its team's stats (validated server-side) |
| `POST /api/flag` | Saves a "my answer should count" flag |
| `GET /api/flags?key=…` | Lists flags, newest first (needs `FLAGS_KEY`) |

## Editing questions

Everything lives in `public/bank.js`. Push the change (or run `deploy --prod` again) to update. Existing stats keep counting because each question is identified by its position in the list. Add new questions at the end of a team's list rather than inserting them in the middle.
