import { ImageResponse } from 'next/og';

export const alt = 'Hi, I’m Richard Trinh. A personal archive of side projects and small businesses.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', background: '#f7f3eb', color: '#292720', display: 'flex', flexDirection: 'column', padding: '64px 80px', fontFamily: 'serif' }}>
      <div style={{ display: 'flex', fontSize: 24, paddingBottom: 32, borderBottom: '1px solid #dcd5c9' }}>trinh<span style={{ color: '#526044' }}>dev</span></div>
      <div style={{ display: 'flex', flexDirection: 'column', marginTop: 64 }}><span style={{ fontSize: 48, letterSpacing: -1 }}>Hi, I’m Richard Trinh.</span><span style={{ color: '#635f56', fontSize: 32, marginTop: 24 }}>I build things on the internet.</span><span style={{ color: '#635f56', fontSize: 32, marginTop: 8 }}>Sometimes they make money.</span></div>
      <div style={{ display: 'flex', fontSize: 23, marginTop: 'auto', color: '#635f56' }}>A record of attempts. Not just highlights.</div>
    </div>,
    size,
  );
}
