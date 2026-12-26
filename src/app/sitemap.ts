import type { MetadataRoute } from 'next';
import { content } from '@/data/content';

export const dynamic = 'force-static';

const sitemap = (): MetadataRoute.Sitemap => [{ url: new URL('/', content.site.url).href }];

export default sitemap;
