import type { Profile } from '@/domain/profile';
import type { Site } from '@/domain/site';

interface StructuredDataProps {
  site: Site;
  profile: Profile;
}

export const StructuredData = ({ site, profile }: StructuredDataProps) => {
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.jobTitle,
    description: site.description,
    url: site.url,
    sameAs: profile.links.map(({ url }) => url),
    knowsLanguage: profile.languages,
  };

  return (
    <script
      type="application/ld+json"
      // Escaping "<" stops content from closing the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }}
    />
  );
};
