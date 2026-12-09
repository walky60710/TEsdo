# Yogeek Shiksha Foundation — website

Home page built from the Figma "Landing v2 (trust order)" design. Next.js 16 (App Router) + Motion, plain CSS.

## Run locally

```bash
npm install
npm run dev
```

## Deploy on Vercel

1. Push this folder to a GitHub repo.
2. In Vercel: **Add New → Project → Import** the repo. Framework preset: Next.js. No settings or environment variables needed.
3. Every push to `main` deploys automatically.

## Scroll animations

- **Hero** (`components/Hero.tsx`): a 300vh section with a sticky stage. Scroll progress drives the three Figma keyframes
  (Start 0% → Mid 45% → End 100%) with ease-in-out `(0.77, 0, 0.175, 1)`. The photo grows by animating `clip-path`,
  the giant word fades from SERVE to REACH, the bottom bar fades and drops, then the shade and headline come in.
- **Footer** (`components/Footer.tsx`): the white sheet starts tilted 4.65° over the orange footer and lifts to a level
  edge as you reach the end of the page. Scroll progress is written to a CSS variable `--k` (1 → 0); `globals.css`
  turns it into `translateY` + `rotate`.
- Both are scrubbed with a light spring so they follow the scroll smoothly.
- With "reduce motion" turned on in the OS, both show their end state and nothing is pinned.

## Placeholders still to replace

- Photos in `public/images/` are the low-resolution Figma placeholders (the hero photo is 797px wide).
- `[registration number]`, `[firm]` and `[Centre 1–3]` in the trust strip and About section.
- Annual report PDF, Privacy, Terms and social links (`href="#"`).
- Nav and footer links point to sections on this page until the other pages exist.
