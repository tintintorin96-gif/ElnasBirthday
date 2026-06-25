# Elna 29 år — Birthday Bingo

An interactive cyberpunk birthday hacking mission built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui (tweakcn cyberpunk theme).

Bypass 12 security nodes to decrypt the final birthday payload.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customization

All bingo content lives in one file:

**[`src/data/bingo.ts`](src/data/bingo.ts)**

- `BINGO_TILES` — array of 12 security nodes, each with a `challenge` (the task shown on the tile front)
- `FINAL_GIFT_MESSAGE` — `title` and `subtitle` revealed after the decryption animation when all nodes are bypassed

Edit the Swedish challenges and final reveal message to match your party.

## Features

- 4×3 security node grid with 3D flip animation
- Mission status tracker (`Security Nodes Bypassed: X / 12`)
- Confetti burst on each bypassed node
- Terminal decryption sequence + typewriter finale at 12/12
- Progress saved in `localStorage` (survives page refresh)
- Subtle reset button with confirmation

## Deploy to GitHub Pages

This app is configured for static export to GitHub Pages at:

**https://tintintorin96-gif.github.io/ElnasBirthday/**

### One-time setup

1. Push this repo to GitHub (`main` branch).
2. Go to [Settings → Pages](https://github.com/tintintorin96-gif/ElnasBirthday/settings/pages).
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose branch **`gh-pages`**, folder **`/ (root)`**, then click **Save**.

### Deploy

Every push to `main` triggers the workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which:

1. Runs `npm ci` and `npm run build` (static export to `out/`)
2. Copies `index.html` to `404.html` for SPA-style routing
3. Pushes the `out/` folder to the `gh-pages` branch (served by GitHub Pages)

### Notes

- Local dev runs at the root (`/`). Production builds use `basePath: /ElnasBirthday`.
- `public/.nojekyll` prevents Jekyll from ignoring the `_next/` folder on GitHub Pages.

## Tech stack

- [Next.js](https://nextjs.org/) (App Router, static export)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) with [tweakcn cyberpunk theme](https://tweakcn.com/r/themes/cyberpunk.json)
- [canvas-confetti](https://www.npmjs.com/package/canvas-confetti)
