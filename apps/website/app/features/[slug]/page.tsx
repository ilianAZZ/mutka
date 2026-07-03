import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FEATURE_ARTICLES, getArticle } from "@/lib/features/articles";
import { SITE_URL } from "@/lib/site";
import { AUTHOR } from "@/lib/authors";
import { FeatureArticle } from "@/components/features/FeatureArticle";

// One feature article per slug, rendered from data through the modular
// template. Statically generated for every article in the registry.

export function generateStaticParams() {
  return FEATURE_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const article = getArticle(slug);
  if (!article) return {};

  const url = `${SITE_URL}/features/${article.slug}`;
  const imageUrl = `${SITE_URL}/images/articles/${article.slug}.jpg`;
  return {
    title: article.title,
    description: article.description,
    keywords: [
      "mutka",
      "macos file explorer",
      "macos file manager",
      article.label.toLowerCase(),
      "modular",
      "module system",
      ...(article.keywords ?? []),
    ],
    alternates: { canonical: `/features/${article.slug}` },
    robots: { index: true, follow: true },
    authors: [{ name: AUTHOR.name, url: AUTHOR.linkedin }],
    openGraph: {
      type: "article",
      url,
      siteName: "Mutka",
      locale: "en_US",
      title: article.title,
      description: article.description,
      publishedTime: article.datePublished,
      modifiedTime: article.dateModified,
      authors: [AUTHOR.name],
      section: article.label,
      tags: article.topics,
      images: [
        {
          url: imageUrl,
          secureUrl: imageUrl,
          width: 1200,
          height: 630,
          alt: article.title,
          type: "image/jpeg",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
      images: [{ url: imageUrl, alt: article.title }],
      creator: "@ilianazz_",
    },
  };
}

export default async function FeaturePage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const article = getArticle(slug);
  if (!article) notFound();

  return <FeatureArticle article={article} />;
}
