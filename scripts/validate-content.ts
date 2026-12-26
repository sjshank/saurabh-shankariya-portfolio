import { content } from '@/data/content';

const isRelease = process.argv.includes('--release');

if (isRelease && new URL(content.site.url).hostname.endsWith('.example')) {
  console.error('Set "url" in content/site.json to the real site address before deploying.');
  process.exit(1);
}

console.log('Content is valid.');
