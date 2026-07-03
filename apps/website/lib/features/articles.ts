// The feature-article registry - pure content, no rendering. Each article is a
// `FeatureArticle` (see ./types) living in its own file in this folder; this
// file only imports them and lists them. Adding a feature page = add a new file
// next to the others and drop its export into `FEATURE_ARTICLES` below.
// The route at app/features/[slug] looks articles up here; the hub at
// app/features lists them.

import type { FeatureArticle } from "./types";
import { MODULAR } from "./modular-architecture";
import { FREE } from "./free-forever";
import { COMPARE_ARTICLE } from "./compare";
import { SAFETY } from "./safety";
import { MANAGER } from "./extension-manager";
import { AI } from "./ai-built-modules";
import { DECLARATIVE } from "./declarative-ui";
import { VFS } from "./virtual-file-system";

/** All feature articles, in the order they appear on the hub. */
export const FEATURE_ARTICLES: FeatureArticle[] = [
  MODULAR,
  FREE,
  COMPARE_ARTICLE,
  SAFETY,
  MANAGER,
  AI,
  DECLARATIVE,
  VFS,
];

export function getArticle(slug: string): FeatureArticle | undefined {
  return FEATURE_ARTICLES.find((a) => a.slug === slug);
}
