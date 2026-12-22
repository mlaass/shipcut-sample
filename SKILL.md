---
name: launch-video
description: Make launch-day video assets for a product from its live web page. Screenshots the page, fills launch.json from what the page actually says (name, headline, accent colour, features, real prices), and renders a 16:9, 9:16 and 1:1 launch video, a README GIF, a Product Hunt gallery image and an Open Graph image with Remotion. Use when someone asks for a launch video, a Product Hunt video or gallery image, a promo clip or an OG image for a site.
---

# Launch video from a product URL

This skill works inside the Shipcut sample repo (a Remotion project). Five scenes: hook, UI zoom with cursor,
feature list, pricing cards, call to action. All text comes from `launch.json`.

## 0. Get the project
If the current folder has no `launch.json` and `src/Root.tsx`, clone the sample first and work inside it:
```
git clone https://github.com/mlaass/shipcut-sample launch-video && cd launch-video
```
Then `npm install` and `npx remotion browser ensure` (downloads Remotion's own headless Chrome, used for screenshots and renders).

## 1. Look at the page
```
node shot.mjs <url> public/home.png 1440 900
```
Open `public/home.png` and look at it. If the part that proves the product works is below the fold, take a second
shot with a scroll offset: `node shot.mjs <url> public/home.png 1440 900 800`.

## 2. Fill launch.json
Use only what is on the page. Never invent prices, numbers, customers or claims.
- `product`: lowercase product name. `wordmark`: the name split in two; the second part gets the accent colour.
- `accent`: the page's main button colour (hex). `background` and `ink`: the page's background and text colours.
- `hook.line1` / `hook.line2`: the page's headline in two short lines (≤ 32 characters each).
- `screen.image`: the screenshot file name inside `public/`; `width`/`height`: its size.
- `screen.zoomTo`: pixel box `{x, y, w, h}` of the one element that shows the product working (a result, a table,
  a chart), about 2:1. `screen.cursorTo`: a point inside it. `screen.caption`: one factual line about it.
- `features`: exactly 3 lines, ≤ 40 characters each, each a concrete fact from the page.
- `pricing.plans`: the real plans and prices from the page; `pricing.note` e.g. "one-time" or "per month".
  If the page shows no prices, ask the user instead of guessing.
- `cta.line`: the main button text. `cta.url`: the bare domain.

## 3. Check before rendering
```
npx remotion still src/index.ts Launch-16x9 check-16x9.png --frame=200
npx remotion still src/index.ts Launch-9x16 check-9x16.png --frame=200
```
Look at both stills: text must not overflow or wrap badly, and the zoom box must land on the element. Adjust and repeat.

## 4. Render everything
```
npm run render
```
Writes `out/launch-16x9.mp4`, `out/launch-9x16.mp4`, `out/launch-1x1.mp4`, `out/readme.gif`,
`out/ph-gallery-1270x760.png` and `out/og-1200x630.png`. Report the file list to the user.

## Rules
- One idea per scene. No claims, numbers or prices that are not on the page. No fake testimonials or logos.
- Remotion's licence: free for individuals and companies of up to 3 people; larger companies need a Remotion
  Company Licence (https://www.remotion.dev/license). Mention it if the user renders for a bigger company.
