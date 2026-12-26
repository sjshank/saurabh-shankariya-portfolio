import type { MetadataRoute } from 'next';
import { content } from '@/data/content';

export const dynamic = 'force-static';

const robots = (): MetadataRoute.Robots => ({
  rules: { userAgent: '*', allow: '/' },
  sitemap: new URL('/sitemap.xml', content.site.url).href,
});

export default robots;
