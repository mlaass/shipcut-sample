# Shipcut free sample: a launch video from one JSON file

![The sample's 16:9 render for Plainlisted](docs/readme.gif)

This GIF was rendered by this repo from `launch.json` (the README GIF is one of the six outputs). Page with all outputs: [shipcut.netlify.app](https://shipcut.netlify.app/?utm_source=github-own&utm_medium=content&utm_campaign=024-shipcut-launch-video-kit)

Five scenes (hook, UI zoom with cursor, feature list, pricing cards, call to action), written in Remotion
(React + TypeScript). Edit `launch.json`, run one command, and you get:

| File | Size | Use it for |
|---|---|---|
| `out/launch-16x9.mp4` | 1920x1080, 17 s | X, YouTube (Product Hunt takes video as a YouTube link) |
| `out/launch-9x16.mp4` | 1080x1920 | Reels, Shorts, TikTok |
| `out/launch-1x1.mp4` | 1080x1080 | LinkedIn, square posts |
| `out/readme.gif` | 960x540 | your GitHub README |
| `out/ph-gallery-1270x760.png` | 1270x760 | Product Hunt gallery image |
| `out/og-1200x630.png` | 1200x630 | link previews (Open Graph) |

The example renders our own product, Plainlisted, from a real screenshot of its live page.

## Use it
```
git clone https://github.com/mlaass/shipcut-sample && cd shipcut-sample
npm install
node shot.mjs https://your-site.com public/home.png 1440 900   # screenshot your page (uses Remotion's headless Chrome)
# edit launch.json: wordmark, accent colour, hook, the screenshot region to zoom into, features, prices, URL
npm run studio      # preview in the browser
npm run render      # writes all six files to out/
```
With Claude Code: open the folder and say "make a launch video for https://your-site.com". The repo is also a
Claude Code skill (`SKILL.md`, name `launch-video`): install it with `npx skills add mlaass/shipcut-sample` or copy
`SKILL.md` into `~/.claude/skills/launch-video/`, and it clones this sample when it needs it.

## Second example: same scenes, different product
`examples/vowelwave/` is the launch.json for a wavetable pack, filled from its live page. Only the JSON and the
screenshot differ from the root example; the scene code is untouched.

![Vowelwave Product Hunt gallery image rendered from examples/vowelwave/launch.json](docs/vowelwave-ph-gallery.png)

To render it: copy `examples/vowelwave/launch.json` over the root `launch.json`, copy `vowelwave-home.png` into
`public/`, then `npm run render`. The rendered video plays on https://shipcut.netlify.app.

## Requirements
Node 18+. Remotion downloads its own headless Chrome into `node_modules` on first render.

## Licences
- This sample: MIT (see `LICENSE`). System fonts only, no music, no stock footage.
- Remotion itself has its own licence: free for individuals and companies of up to 3 people; larger companies need a
  Remotion Company Licence (https://www.remotion.dev/license). Check it before you render for a bigger company.

## The full kit
The full Shipcut kit (early access) adds 9 scenes (problem, before/after, changelog reel, social-proof slot, captions),
three style themes, a Product Hunt / X / LinkedIn spec sheet, a Claude Code prompt pack and three worked example projects:
[shipcut.netlify.app](https://shipcut.netlify.app/?utm_source=github-own&utm_medium=content&utm_campaign=024-shipcut-launch-video-kit)

Made by Shipcut, a brand of Top Focus LLC.
