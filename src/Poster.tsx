import React from 'react';
import {AbsoluteFill, Img, staticFile, useVideoConfig} from 'remotion';
import {font, unit} from './theme';
type Data = typeof import('../launch.json');

// Product Hunt gallery image (1270x760) and OG image (1200x630) from the same launch.json.
export const Poster: React.FC<{data: Data}> = ({data}) => {
  const {width, height} = useVideoConfig();
  const u = unit(width, height);
  const s = data.screen;
  const shotW = width * 0.5;
  return (
    <AbsoluteFill style={{background: data.background, fontFamily: font, flexDirection: 'row', alignItems: 'center', padding: u * 7, gap: u * 5}}>
      <div style={{flex: 1}}>
        <div style={{fontWeight: 800, fontSize: u * 5, color: data.ink}}>{data.wordmark[0]}<span style={{color: data.accent}}>{data.wordmark[1]}</span></div>
        <div style={{fontSize: u * 7.5, fontWeight: 800, lineHeight: 1.05, color: data.ink, marginTop: u * 3}}>{data.hook.line1}</div>
        <div style={{fontSize: u * 7.5, fontWeight: 800, lineHeight: 1.05, color: data.accent}}>{data.hook.line2}</div>
      </div>
      <div style={{width: shotW, height: shotW * (s.zoomTo.h / s.zoomTo.w), overflow: 'hidden', borderRadius: u * 1.2,
        boxShadow: '0 16px 50px rgba(0,0,0,.16)', border: '1px solid #ddd', position: 'relative', background: '#fff'}}>
        <Img src={staticFile(s.image)} style={{position: 'absolute', width: s.width * (shotW / s.zoomTo.w),
          left: -s.zoomTo.x * (shotW / s.zoomTo.w), top: -s.zoomTo.y * (shotW / s.zoomTo.w)}} />
      </div>
    </AbsoluteFill>
  );
};
