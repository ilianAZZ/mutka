// The site's author identity - one source of truth for the byline, the
// author card at the foot of every article and the `Person` JSON-LD node.
// Imported by the article template and the compare page so the name, bio and
// LinkedIn URL can never drift apart across pages.

import { SITE_URL } from "./site";

export const AUTHOR = {
  /** JSON-LD `@id` for the Person node, referenced by every article. */
  id: `${SITE_URL}/#author-ilian`,
  name: "Ilian",
  jobTitle: "Senior Software Engineer",
  bio: "A senior software engineer, he founds and runs several tech companies. He builds products around messaging APIs, automation and AI integration, and shares here what he learns while building.",
  /** Served from public/ - downloaded from ilianazz.com. */
  image: "/images/ilian.png",
  linkedin: "https://www.linkedin.com/in/ilianazz/",
  twitter: "https://twitter.com/ilianazz_",
  website: "https://ilianazz.com",
} as const;

/** The `Person` node embedded in every article's JSON-LD `@graph`. */
export function authorJsonLd(): Record<string, unknown> {
  return {
    "@type": "Person",
    "@id": AUTHOR.id,
    name: AUTHOR.name,
    jobTitle: AUTHOR.jobTitle,
    description: AUTHOR.bio,
    image: `${SITE_URL}${AUTHOR.image}`,
    url: AUTHOR.website,
    sameAs: [AUTHOR.linkedin],
  };
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** "2026-06-27" → "June 27, 2026" (deterministic, no Date/timezone involved). */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

/** "2026-06-27" → "June 2026" - the short form used by the author card. */
export function formatMonth(iso: string): string {
  const [y, m] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}
