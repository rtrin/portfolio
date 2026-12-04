import { ImageResponse } from 'next/og';

export const alt = 'Richard Trinh — I build things on the internet. Sometimes they make money.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', background: '#f7f3eb', color: '#292720', display: 'flex', flexDirection: 'column', padding: '64px 80px', fontFamily: 'serif' }}>
      <div style={{ display: 'flex', fontSize: 27, paddingBottom: 32, borderBottom: '1px solid #dcd5c9' }}>Richard Trinh</div>
      <div style={{ display: 'flex', flexDirection: 'column', fontSize: 72, lineHeight: 1.1, letterSpacing: -3, marginTop: 48 }}><span>I build things on the internet.</span><span style={{ color: '#526044', fontStyle: 'italic' }}>Sometimes they make money.</span></div>
      <div style={{ display: 'flex', fontSize: 23, marginTop: 'auto', color: '#635f56' }}>A record of attempts. Not just highlights.</div>
    </div>,
    size,
  );
}
