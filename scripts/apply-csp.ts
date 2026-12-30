import { createHash } from 'node:crypto';
import { globSync, readFileSync, writeFileSync } from 'node:fs';

const INLINE_SCRIPT = /<script\b([^>]*)>([\s\S]*?)<\/script\b[^>]*>/gi;

const hashScript = (source: string) =>
  `'sha256-${createHash('sha256').update(source).digest('base64')}'`;

const buildPolicy = (html: string) => {
  const hashes = [...html.matchAll(INLINE_SCRIPT)]
    .filter(([, attributes = '']) => !/\bsrc=|application\/ld\+json/i.test(attributes))
    .map(([, , source = '']) => hashScript(source));

  return [
    "default-src 'self'",
    ["script-src 'self'", ...new Set(hashes)].join(' '),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
  ].join('; ');
};

const pages = globSync('out/**/*.html');

// A meta tag avoids Cloudflare's 2,000-character header limit as content grows.
pages.forEach((page) => {
  const html = readFileSync(page, 'utf8');
  const meta = `<meta http-equiv="Content-Security-Policy" content="${buildPolicy(html)}"/>`;
  const secured = html.replace(/<head\b[^>]*>/i, (head) => `${head}${meta}`);
  if (secured === html) throw new Error(`No <head> found in ${page}`);
  writeFileSync(page, secured);
});

if (pages.length === 0) throw new Error('No HTML found in out/. Run next build first.');
console.log(`Applied a Content Security Policy to ${pages.length} pages.`);
