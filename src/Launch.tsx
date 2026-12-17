import React from 'react';
import {AbsoluteFill, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {font, unit} from './theme';

type Data = typeof import('../launch.json');

// Scene lengths in frames (30 fps). One idea per scene; nothing animates all at once.
const S = {hook: 75, screen: 150, features: 120, pricing: 90, cta: 90};
export const LAUNCH_FRAMES = S.hook + S.screen + S.features + S.pricing + S.cta;

const Wordmark: React.FC<{data: Data; size: number}> = ({data, size}) => (
  <div style={{fontFamily: font, fontWeight: 800, fontSize: size, letterSpacing: -0.02 * size, color: data.ink}}>
    {data.wordmark[0]}<span style={{color: data.accent}}>{data.wordmark[1]}</span>
  </div>
);

const useIn = (delay: number, dur = 18) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: f - delay, fps, durationInFrames: dur, config: {damping: 200}});
};

const Rise: React.FC<{delay: number; children: React.ReactNode}> = ({delay, children}) => {
  const p = useIn(delay);
  return <div style={{opacity: p, transform: `translateY(${(1 - p) * 24}px)`}}>{children}</div>;
};

const Hook: React.FC<{data: Data}> = ({data}) => {
  const {width, height} = useVideoConfig();
  const u = unit(width, height);
  const portrait = height > width;
  return (
    <AbsoluteFill style={{justifyContent: 'center', padding: u * 8, fontFamily: font}}>
      <Rise delay={0}><Wordmark data={data} size={u * 5} /></Rise>
      <div style={{height: u * 4}} />
      <Rise delay={10}><div style={{fontSize: u * (portrait ? 9 : 9.5), fontWeight: 800, lineHeight: 1.05, color: data.ink}}>{data.hook.line1}</div></Rise>
      <Rise delay={22}><div style={{fontSize: u * (portrait ? 9 : 9.5), fontWeight: 800, lineHeight: 1.05, color: data.accent}}>{data.hook.line2}</div></Rise>
    </AbsoluteFill>
  );
};

const Cursor: React.FC<{size: number}> = ({size}) => (
  <svg width={size} height={size * 1.4} viewBox="0 0 20 28">
    <path d="M1 1 L1 22 L6 17 L10 26 L13 25 L9 16 L16 16 Z" fill="#111" stroke="#fff" strokeWidth="1.5" />
  </svg>
);

const Screen: React.FC<{data: Data}> = ({data}) => {
  const f = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const u = unit(width, height);
  const s = data.screen;
  // Fit the full screenshot in a browser frame, then zoom into the region of interest.
  const portrait = height > width;
  // Portrait: a tall phone-width window onto the page instead of a tiny full-page thumbnail.
  const fitScale = portrait ? (width * 0.92) / s.width : Math.min((width * 0.86) / s.width, (height * 0.7) / s.height);
  const viewW = s.width * fitScale;
  const viewH = portrait ? height * 0.42 : s.height * fitScale;
  const z = interpolate(f, [30, 75], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const zoomScale = Math.min(viewW / s.zoomTo.w, viewH / s.zoomTo.h) * 0.98;
  const scale = fitScale + (zoomScale - fitScale) * z;
  const cx = s.width / 2 + (s.zoomTo.x + s.zoomTo.w / 2 - s.width / 2) * z;
  const cy = s.height / 2 + (s.zoomTo.y + s.zoomTo.h / 2 - s.height / 2) * z;
  const cur = interpolate(f, [70, 105], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const curX = (s.zoomTo.x + s.zoomTo.w + 40) + (s.cursorTo.x - (s.zoomTo.x + s.zoomTo.w + 40)) * cur;
  const curY = (s.zoomTo.y + s.zoomTo.h) + (s.cursorTo.y - (s.zoomTo.y + s.zoomTo.h)) * cur;
  const click = interpolate(f, [106, 112, 124], [0, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const appear = useIn(0, 20);
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', fontFamily: font, gap: u * 4}}>
      <div style={{opacity: appear, transform: `scale(${0.96 + 0.04 * appear})`, width: viewW, borderRadius: u * 1.2,
        overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,.18)', border: '1px solid #ddd', background: '#fff'}}>
        <div style={{height: u * 3, background: '#eceae4', display: 'flex', alignItems: 'center', gap: u * 0.8, paddingLeft: u * 1.2}}>
          {['#d9d6cf', '#d9d6cf', '#d9d6cf'].map((c, i) => <div key={i} style={{width: u, height: u, borderRadius: u, background: c}} />)}
        </div>
        <div style={{position: 'relative', width: viewW, height: viewH, overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: viewW / 2 - cx * scale, top: viewH / 2 - cy * scale, width: s.width * scale, height: s.height * scale}}>
            <Img src={staticFile(s.image)} style={{width: '100%', height: '100%'}} />
            {cur > 0 && (
              <div style={{position: 'absolute', left: curX * scale, top: curY * scale}}>
                <div style={{position: 'absolute', left: -u * 2, top: -u * 2, width: u * 4, height: u * 4, borderRadius: u * 4,
                  background: data.accent, opacity: click * 0.35, transform: `scale(${0.5 + click})`}} />
                <Cursor size={u * 2.6} />
              </div>
            )}
          </div>
        </div>
      </div>
      <Sequence from={95} layout="none">
        <Rise delay={0}><div style={{fontSize: u * (portrait ? 5 : 4.2), fontWeight: 700, color: data.ink, textAlign: 'center', maxWidth: width * 0.84}}>{s.caption}</div></Rise>
      </Sequence>
    </AbsoluteFill>
  );
};

const Features: React.FC<{data: Data}> = ({data}) => {
  const {width, height} = useVideoConfig();
  const u = unit(width, height);
  return (
    <AbsoluteFill style={{justifyContent: 'center', padding: u * 8, fontFamily: font, gap: u * 3.5}}>
      {data.features.map((t, i) => (
        <Rise key={t} delay={i * 22}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: u * 2.5}}>
            <div style={{fontSize: u * 4, fontWeight: 800, color: data.accent, minWidth: u * 5}}>{String(i + 1).padStart(2, '0')}</div>
            <div style={{fontSize: u * 6, fontWeight: 700, color: data.ink, lineHeight: 1.15}}>{t}</div>
          </div>
        </Rise>
      ))}
    </AbsoluteFill>
  );
};

const Pricing: React.FC<{data: Data}> = ({data}) => {
  const {width, height} = useVideoConfig();
  const u = unit(width, height);
  const portrait = height > width;
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', fontFamily: font, gap: u * 4,
      flexDirection: portrait ? 'column' : 'row'}}>
      {data.pricing.plans.map((p, i) => (
        <Rise key={p.name} delay={i * 14}>
          <div style={{background: '#fff', border: `2px solid ${i === 0 ? data.accent : '#ddd'}`, borderRadius: u * 1.5,
            padding: `${u * 4}px ${u * 5}px`, minWidth: u * 34, boxShadow: '0 12px 40px rgba(0,0,0,.08)'}}>
            <div style={{fontSize: u * 11, fontWeight: 800, color: data.ink}}>{p.price}</div>
            <div style={{fontSize: u * 3.6, color: '#444', marginTop: u}}>{p.name}</div>
            <div style={{fontSize: u * 2.8, color: data.accent, marginTop: u * 1.5, fontWeight: 700}}>{data.pricing.note}</div>
          </div>
        </Rise>
      ))}
    </AbsoluteFill>
  );
};

const Cta: React.FC<{data: Data}> = ({data}) => {
  const {width, height} = useVideoConfig();
  const u = unit(width, height);
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', fontFamily: font, gap: u * 4, textAlign: 'center'}}>
      <Rise delay={0}><Wordmark data={data} size={u * 10} /></Rise>
      <Rise delay={12}><div style={{fontSize: u * 5, fontWeight: 700, color: data.ink}}>{data.cta.line}</div></Rise>
      <Rise delay={24}><div style={{fontSize: u * 4, color: '#fff', background: data.accent, padding: `${u * 1.5}px ${u * 3.5}px`,
        borderRadius: u}}>{data.cta.url}</div></Rise>
    </AbsoluteFill>
  );
};

// Each scene fades out over its last 8 frames so cuts never jump.
const Scene: React.FC<{len: number; children: React.ReactNode}> = ({len, children}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [len - 8, len], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>;
};

export const Launch: React.FC<{data: Data}> = ({data}) => {
  let t = 0;
  const at = (len: number) => { const from = t; t += len; return from; };
  const scenes: [number, React.FC<{data: Data}>][] = [
    [S.hook, Hook], [S.screen, Screen], [S.features, Features], [S.pricing, Pricing], [S.cta, Cta],
  ];
  return (
    <AbsoluteFill style={{background: data.background}}>
      {scenes.map(([len, C], i) => (
        <Sequence key={i} from={at(len)} durationInFrames={len}>
          <Scene len={i === scenes.length - 1 ? len + 100 : len}><C data={data} /></Scene>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
