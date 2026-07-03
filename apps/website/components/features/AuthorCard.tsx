import { AUTHOR, formatMonth } from "@/lib/authors";

// The "Written by" card shown at the foot of every article. Pure presentation
// - the identity itself lives in lib/authors.ts, and the matching `Person`
// JSON-LD node is emitted by the article template.

export function AuthorCard({ updated }: { updated: string }) {
  return (
    <aside className="ft-author" aria-label="About the author">
      <span className="ft-kicker">Written by</span>
      <div className="ft-author-row">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={AUTHOR.image}
          alt={`Portrait of ${AUTHOR.name}`}
          width={64}
          height={64}
          loading="lazy"
          className="ft-author-pic"
        />
        <div className="ft-author-main">
          <p className="ft-author-name">
            {AUTHOR.name} <span aria-hidden="true">·</span>{" "}
            <span className="ft-author-role">{AUTHOR.jobTitle}</span>
          </p>
          <p className="ft-author-bio">{AUTHOR.bio}</p>
          <div className="ft-author-meta">
            <a
              href={AUTHOR.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="ft-author-link"
            >
              View LinkedIn profile <span aria-hidden="true">↗</span>
            </a>
            <a
              href={AUTHOR.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="ft-author-link"
            >
              View Twitter/X profile <span aria-hidden="true">↗</span>
            </a>
            <span className="ft-author-updated">Updated {formatMonth(updated)}</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
