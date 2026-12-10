# Yogeek Shiksha — Vercel build notes

Last updated: 11 Dec 2026. The live Vercel site has not been updated since the first zip; everything below is about the
next zip.

## Leave as it is on the live site

- **Footer.** No layout or style changes. The only addition is the request line writing itself in word by word
  (see "In this zip").
- **Every other section not listed under "In this zip".** No changes until we discuss them.

## Dropped for now

- **Phone wireframes in Figma** ("Home — mobile 390 (wireframes…)"). Not used for this build. The frames are still in
  the Figma file and can be deleted.
- **Framer port.** Paused. The Framer project (Stellar Pineapple) keeps its current state.

## In this zip

| Area | Change | Files |
| --- | --- | --- |
| Footer request text | Writes in word by word when the footer is revealed: each word fades in from 6px lower and slightly blurred, 0.045s apart, 0.5s ease-out. Screen readers get the full sentence at once. | `components/TypedText.tsx`, `components/Footer.tsx` |
| Hero end state | Text sized to Figma "03 Hero · End": headline reaches 72px, body text 32px, orange block 47.7% of the screen (429 of 900). Layout unchanged. | `app/globals.css` (`.hero-panel*`) |
| Custom cursor | Arrow doodle with the orange outline (`/cursor.svg`), orange-filled version on links and buttons (`/cursor-pointer.svg`). PNG copies added as fallbacks for browsers that refuse SVG cursors. Mouse only: touch screens keep the normal behaviour. | `public/cursor*.svg`, `public/cursor*.png`, `app/globals.css` |
| Voices, desktop and tablet | Figma 14 → 15 → 16: when the section is 60% on screen, the full-screen video shrinks through the 760 × 560 box into the focused card of the strip, in 1.6s (ease `0.77, 0, 0.175, 1`). The "Sound off · Tap for sound" label rides along in the corner and shrinks to 73%. Plays once. | `components/Voices.tsx`, `app/globals.css` (`.voices*`) |
| Voices, phone (under 810px) | Same shrink, landing in a vertical 9:16 card (216 × 384). The strip becomes a swipeable row that snaps each card to the centre. The centre card is full size; the others step down in the same proportions as the desktop strip (260×340 → 168×184 → 96×112 → 48×64), with an even 12px gap at every size. Only transform and clip-path change while swiping. | `components/Voices.tsx`, `app/globals.css` |
| Reduced motion | Voices skips the shrink and shows the settled strip. | `components/Voices.tsx` |

## Still open (to discuss)

- The Voices "video" is a photo (`/images/photo-2.jpg`). Swap in a real clip when there is one.
- Other strip images are reused stand-ins.
- FAQ open-and-close, phone menu, real contact email, Stripe link, placeholder text ("[Centre name]", "[year]").

## Checked

- `npm run build`: passes (TypeScript and static export of all 9 routes).
- Desktop 1440 × 900 and phone 390 × 844 in Chromium: the Voices shrink lands exactly on the focused card with no
  jump in the image crop; the phone row starts centred on the featured video and resizes cards smoothly while
  swiping.
- Not checked: Safari and Firefox, real phones, the cursor on the live domain.
