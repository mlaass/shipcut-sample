import React from 'react';
import {Composition, Still} from 'remotion';
import {Launch, LAUNCH_FRAMES} from './Launch';
import {Poster} from './Poster';
import data from '../launch.json';

// One launch.json, every launch-day format. Add a format = add one line here.
const formats = [
  {id: 'Launch-16x9', width: 1920, height: 1080}, // X, YouTube (Product Hunt takes video as a YouTube link)
  {id: 'Launch-9x16', width: 1080, height: 1920}, // Reels, Shorts, TikTok
  {id: 'Launch-1x1', width: 1080, height: 1080}, // LinkedIn, X square
  {id: 'Readme-GIF', width: 960, height: 540},
];

export const Root: React.FC = () => (
  <>
    {formats.map((f) => (
      <Composition key={f.id} id={f.id} component={Launch} durationInFrames={LAUNCH_FRAMES}
        fps={30} width={f.width} height={f.height} defaultProps={{data}} />
    ))}
    <Still id="PH-Gallery" component={Poster} width={1270} height={760} defaultProps={{data}} />
    <Still id="OG-Image" component={Poster} width={1200} height={630} defaultProps={{data}} />
  </>
);
