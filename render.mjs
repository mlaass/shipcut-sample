// Render every launch-day deliverable from launch.json into out/.
import {bundle} from '@remotion/bundler';
import {renderMedia, renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const jobs = [
  ['Launch-16x9', 'out/launch-16x9.mp4', 'h264'],
  ['Launch-9x16', 'out/launch-9x16.mp4', 'h264'],
  ['Launch-1x1', 'out/launch-1x1.mp4', 'h264'],
  ['Readme-GIF', 'out/readme.gif', 'gif'],
];
for (const [id, out, codec] of jobs) {
  const composition = await selectComposition({serveUrl, id});
  await renderMedia({composition, serveUrl, codec, outputLocation: out,
    ...(codec === 'gif' ? {everyNthFrame: 3, numberOfGifLoops: null} : {crf: 20})});
  console.log('rendered', out);
}
for (const [id, out] of [['PH-Gallery', 'out/ph-gallery-1270x760.png'], ['OG-Image', 'out/og-1200x630.png']]) {
  const composition = await selectComposition({serveUrl, id});
  await renderStill({composition, serveUrl, output: out});
  console.log('rendered', out);
}
