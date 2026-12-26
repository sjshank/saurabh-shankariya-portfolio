import { ImageResponse } from 'next/og';
import { content } from '@/data/content';

export const dynamic = 'force-static';

const { profile } = content;

export const GET = () =>
  new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 72,
        color: '#ffffff',
        backgroundColor: '#0a0a0a',
        backgroundImage: 'linear-gradient(135deg, #1e1b4b 0%, #0a0a0a 55%)',
      }}
    >
      <div style={{ display: 'flex', fontSize: 28, color: '#a5b4fc' }}>{profile.jobTitle}</div>
      <div style={{ display: 'flex', flexDirection: 'column', fontSize: 72, lineHeight: 1.1 }}>
        <span>{profile.headline}</span>
        <span style={{ color: '#6ee7b7' }}>{profile.headlineAccent}</span>
      </div>
      <div style={{ display: 'flex', fontSize: 32, color: '#d4d4d8' }}>{profile.name}</div>
    </div>,
    { width: 1200, height: 630 },
  );
