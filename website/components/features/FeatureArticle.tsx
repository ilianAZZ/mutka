import Link from "next/link";
import type {
  FeatureArticle as Article,
  FaqSection,
  SourcesSection,
} from "@/lib/features/types";
import { SITE_URL } from "@/lib/site";
import { GITHUB_URL } from "@/app/layout.config";
import { AUTHOR, authorJsonLd, formatDate } from "@/lib/authors";
import { getArticle } from "@/lib/features/articles";
import { SectionRenderer } from "./SectionRenderer";
import { AuthorCard } from "./AuthorCard";
import { stripInline } from "./Inline";

// The feature-article template. Renders an `Article`'s modular sections into
// native blocks, themes the page with the article accent, and emits per-page
// structured data (TechArticle + Person author + BreadcrumbList + FAQPage)
// for SEO. Every article carries a visible byline and closes with the shared
// author card, so each page reads as a real, attributed, sourced article.

interface Crumb {
  label: string;
  href?: string;
}

interface Props {
  article: Article;
  /** Absolute path of the page (defaults to the /features/<slug> route). */
  path?: string;
  /** Breadcrumb trail; the last entry is the current page. */
  crumbs?: Crumb[];
}

function buildJsonLd(article: Article, url: string, crumbs: Crumb[]) {
  const faqItems = article.sections
    .filter((s): s is FaqSection => s.kind === "faq")
    .flatMap((s) => s.items);
  const citations = article.sections
    .filter((s): s is SourcesSection => s.kind === "sources")
    .flatMap((s) => s.items);

  const imageUrl = `${SITE_URL}/images/articles/${article.slug}.jpg`;

  const graph: Record<string, unknown>[] = [
    {
      "@type": "TechArticle",
      "@id": `${url}#article`,
      headline: article.title,
      name: article.title,
      description: article.description,
      url,
      inLanguage: "en-US",
      datePublished: article.datePublished,
      dateModified: article.dateModified,
      image: {
        "@type": "ImageObject",
        "@id": `${url}#image`,
        url: imageUrl,
        contentUrl: imageUrl,
        width: 1200,
        height: 630,
      },
      thumbnailUrl: imageUrl,
      articleSection: article.label,
      author: { "@id": AUTHOR.id },
      publisher: {
        "@type": "Organization",
        "@id": `${SITE_URL}/#org`,
        name: "Mutka",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/icon.png`,
          width: 512,
          height: 512,
        },
      },
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#app` },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      ...(citations.length && {
        citation: citations.map((c) => ({
          "@type": "WebPage",
          name: c.label,
          url: c.href,
        })),
      }),
    },
    authorJsonLd(),
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: crumbs.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.label,
        item: c.href ? `${SITE_URL}${c.href}` : url,
      })),
    },
  ];

  if (faqItems.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: faqItems.map((it) => ({
        "@type": "Question",
        name: it.q,
        acceptedAnswer: { "@type": "Answer", text: stripInline(it.a) },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

export function FeatureArticle({ article, path, crumbs }: Props) {
  const pagePath = path ?? `/features/${article.slug}`;
  const url = `${SITE_URL}${pagePath}`;
  const trail: Crumb[] = crumbs ?? [
    { label: "Home", href: "/" },
    { label: "Features", href: "/features" },
    { label: article.label },
  ];
  const jsonLd = buildJsonLd(article, url, trail);
  const related = (article.related ?? [])
    .map(getArticle)
    .filter((a): a is Article => Boolean(a));

  return (
    <main
      className="ft-article"
      style={{
        ["--ac" as string]: article.accent,
        ["--mutka-accent" as string]: article.accent,
      }}
    >
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb trail — visible, and mirrored by BreadcrumbList JSON-LD */}
      <nav className="ft-crumbs" aria-label="Breadcrumb">
        {trail.map((c, i) =>
          i < trail.length - 1 && c.href ? (
            <span key={c.label} className="ft-crumb">
              <Link href={c.href}>{c.label}</Link>
              <span aria-hidden="true"> /</span>
            </span>
          ) : (
            <span key={c.label} aria-current="page">
              {c.label}
            </span>
          ),
        )}
      </nav>

      {/* Cover image: visible on the page and matches the og:image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/images/articles/${article.slug}.jpg`}
        alt={article.title}
        width={1200}
        height={630}
        className="ft-cover"
      />

      <article className="ft-sections">
        {article.sections.map((section, i) => (
          <SectionRenderer key={section.id ?? `${section.kind}-${i}`} section={section} />
        ))}

        {/* Byline — who wrote it and when it was last touched */}
        <footer className="ft-byline-wrap">
          <p className="ft-byline">
            By{" "}
            <a href={AUTHOR.linkedin} target="_blank" rel="noopener noreferrer">
              {AUTHOR.name}
            </a>{" "}
            · {AUTHOR.jobTitle} · Published{" "}
            <time dateTime={article.datePublished}>{formatDate(article.datePublished)}</time>
            {article.dateModified !== article.datePublished && (
              <>
                {" "}
                · Updated{" "}
                <time dateTime={article.dateModified}>{formatDate(article.dateModified)}</time>
              </>
            )}
          </p>
          <AuthorCard updated={article.dateModified} />
        </footer>
      </article>

      {related.length > 0 && (
        <section className="ft-block ft-related" aria-labelledby="related-h">
          <h2 id="related-h" className="ft-h2">
            Keep exploring
          </h2>
          <div className="ft-grid">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/features/${r.slug}`}
                className="ft-grid-card ft-related-card"
                style={{ ["--ac" as string]: r.accent }}
              >
                <span className="ft-grid-badge">{r.badge}</span>
                <h3 className="ft-grid-title">{r.label}</h3>
                <p className="ft-grid-body">{r.hook}</p>
                <span className="ft-related-go">Read →</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <footer className="ft-foot">
        <Link href="/features">← All features</Link>
        <a href={GITHUB_URL} target="_blank" rel="noreferrer">
          Star on GitHub
        </a>
      </footer>
    </main>
  );
}
