import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { content } from '@/data/content';
import { themeScript } from '@/shared/theme/theme-script';
import { themeColors } from '@/shared/theme/theme-store';
import './globals.css';

const { site, profile } = content;
const initialTheme = site.defaultTheme === 'light' ? 'light' : 'dark';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  authors: [{ name: profile.name, url: site.url }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: profile.name,
    title: site.title,
    description: site.description,
    locale: site.locale,
    images: [{ url: '/og.png', width: 1200, height: 630, alt: site.title }],
  },
  twitter: { card: 'summary_large_image', images: ['/og.png'] },
};

export const viewport: Viewport = { themeColor: themeColors[initialTheme] };

const RootLayout = ({ children }: { children: ReactNode }) => (
  <html
    lang={site.locale.slice(0, 2)}
    data-theme={initialTheme}
    data-default-theme={site.defaultTheme}
    data-scroll-behavior="smooth"
    suppressHydrationWarning
  >
    <body className="relative min-h-screen overflow-x-hidden bg-canvas font-sans text-fg-soft antialiased">
      <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      <div className="pointer-events-none fixed inset-0 z-0 bg-dot-grid opacity-35" />
      <div className="pointer-events-none fixed top-0 left-1/2 z-0 h-85 w-220 -translate-x-1/2 rounded-full bg-glow blur-[130px]" />
      {children}
    </body>
  </html>
);

export default RootLayout;
