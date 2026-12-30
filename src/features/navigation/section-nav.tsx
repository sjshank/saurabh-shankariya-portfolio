'use client';

import { useEffect, useState } from 'react';
import type { Site } from '@/domain/site';
import { cn } from '@/shared/lib/cn';

interface SectionNavProps {
  items: Site['navigation'];
}

export const SectionNav = ({ items }: SectionNavProps) => {
  const [active, setActive] = useState<string | undefined>(undefined);

  useEffect(() => {
    const sections = items
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav
      aria-label="Sections"
      className="hidden items-center gap-1 text-xs font-medium text-fg-subtle md:flex"
    >
      {items.map((item) => {
        const isActive = active === item.id;

        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={isActive ? 'location' : undefined}
            className={cn(
              'rounded-lg px-3 py-1.5 transition-colors hover:bg-tint hover:text-fg',
              isActive && 'bg-tint text-fg',
            )}
          >
            {item.label}
          </a>
        );
      })}
    </nav>
  );
};
