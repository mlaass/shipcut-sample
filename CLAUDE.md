# Filling launch.json (instructions for Claude Code)
When asked to make a launch video for a site:
1. Run `node shot.mjs <url> public/home.png 1440 900` and look at the screenshot.
2. Fill `launch.json`: `wordmark` = the product name split into two parts (the second part gets the accent colour);
   `accent` = the site's main button colour; `hook` = the site's headline in two short lines (≤ 32 characters each);
   `screen.zoomTo` = the pixel box of the one element that proves the product works (a result, a table, a chart), about 2:1;
   `screen.cursorTo` = the point inside it worth "clicking"; `features` = 3 lines, ≤ 40 characters, each a concrete fact from the page;
   `pricing.plans` = the real prices from the page (never invent prices); `cta` = the main button text and the bare domain.
3. Render stills to check: `npx remotion still src/index.ts Launch-16x9 check.png --frame=200` (and Launch-9x16).
4. Then `npm run render`.
Rules: one idea per scene, no claims that are not on the page, no fake testimonials.
