import type { Metadata } from 'next';
import Link from 'next/link';
import { content } from '@/data/content';

const { notFound } = content.site;

export const metadata: Metadata = { title: notFound.title, robots: { index: false } };

const NotFound = () => (
  <main className="relative z-10 mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center gap-4 px-6 text-center">
    <p className="font-mono text-sm text-indigo-ink">404</p>
    <h1 className="text-3xl font-semibold tracking-tight text-fg">{notFound.title}</h1>
    <p className="text-fg-subtle">{notFound.message}</p>
    <Link
      href="/"
      className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-on-primary transition-colors hover:bg-primary-hover"
    >
      {notFound.action}
    </Link>
  </main>
);

export default NotFound;
