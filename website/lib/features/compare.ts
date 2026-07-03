// The comparison article: Mutka side by side with its two closest
// alternatives, Spacedrive (the major open-source file explorer) and
// Path Finder (the major commercial Finder replacement). It lives in the
// article registry like every other article and renders at /features/compare.
//
// Facts checked June 2026 against the vendors' own pages (see the sources
// section): Path Finder is proprietary at $29.95/year ($2.95/month);
// Spacedrive is AGPL-3.0, free, cross-platform, with a v2 rewrite underway
// since June 2025 after the v1 alpha was paused.

import type { FeatureArticle } from "./types";

export const COMPARE_ARTICLE: FeatureArticle = {
  slug: "compare",
  label: "Compare",
  title: "Mutka vs Path Finder vs Spacedrive: which file explorer?",
  description:
    "An honest comparison of Mutka with the two biggest alternatives: Path Finder (commercial, closed source) and Spacedrive (open source, cross-platform). Features, pricing, extensibility and architecture.",
  hook: "Open source and free forever, with a modular architecture no other file manager has.",
  topics: ["Open source", "Free forever", "Modular"],
  accent: "#0a84ff",
  badge: "⇄",
  keywords: [
    "path finder alternative",
    "spacedrive alternative",
    "finder replacement",
    "macos file manager comparison",
    "open source file explorer",
  ],
  datePublished: "2026-06-30",
  dateModified: "2026-07-03",
  related: ["modular-architecture", "free-forever", "safety"],
  sections: [
    {
      kind: "hero",
      kicker: "honest comparison",
      title: "Mutka vs Path Finder vs Spacedrive",
      subtitle:
        "If you're replacing Finder on macOS, three names come up: Path Finder, the veteran commercial power tool; Spacedrive, the open-source cross-platform explorer; and Mutka. Here's how they actually differ in features, pricing, licensing and architecture.",
      badges: ["Open source", "Free forever", "Modular to the core"],
      cta: [
        { label: "Get Mutka, it's free", href: "/", variant: "primary" },
        { label: "See all features", href: "/features", variant: "ghost" },
      ],
    },
    {
      kind: "prose",
      heading: "Three very different answers to the same question",
      lede: true,
      body: [
        "[Path Finder](https://cocoatech.io/product/path-finder/) has been the reference Finder replacement since 2001: a mature, proprietary macOS app packed with power features (dual-pane browsing, batch rename, folder sync), sold as a subscription at $29.95 a year, or $2.95 a month.",
        "[Spacedrive](https://github.com/spacedriveapp/spacedrive) is the open-source heavyweight: an AGPL-3.0, cross-platform explorer written in Rust, built around a virtual distributed filesystem that indexes your files across devices and clouds. Its v1 alpha was paused, and a ground-up v2 rewrite has been underway since June 2025.",
        "Mutka takes a third path: a free, [MIT-licensed](https://github.com/ilianAZZ/mutka), macOS explorer built with Tauri 2 and React, whose defining idea is [a modular architecture](/features/modular-architecture). The core ships only infrastructure, and every feature (even copy-paste) is a swappable, [permission-sandboxed](/features/safety) module anyone can write, share or generate with AI.",
      ],
    },
    {
      kind: "compare",
      heading: "Feature by feature",
      intro:
        "✓ means the product ships it today; ✗ means it doesn't. Facts checked June 2026, corrections welcome on [GitHub](https://github.com/ilianAZZ/mutka/issues).",
      columns: [
        { name: "Mutka", tagline: "modular & open", href: "https://mutka.app", highlight: true },
        { name: "Spacedrive", tagline: "open source", href: "https://www.spacedrive.com" },
        { name: "Path Finder", tagline: "commercial", href: "https://cocoatech.io/product/path-finder/" },
      ],
      rows: [
        { label: "Open source", note: "License", values: ["✓ MIT", "✓ AGPL-3.0", false] },
        { label: "Free", note: "Pricing", values: ["Free forever", "Free (alpha)", "$29.95 / year"] },
        { label: "Platform", values: ["macOS (Tauri 2 + React)", "macOS · Windows · Linux", "macOS"] },
        {
          label: "Modular architecture",
          note: "Every feature is a replaceable module",
          values: [true, false, "UI panes only"],
        },
        {
          label: "Third-party extensions",
          note: "A public API for community add-ons",
          values: ["✓ one-file modules", false, false],
        },
        {
          label: "Extension sandbox & permissions",
          note: "Untrusted code isolated, capabilities declared",
          values: [true, "—", "—"],
        },
        {
          label: "Install / remove extensions live",
          note: "No restart required",
          values: [true, "—", "—"],
        },
        {
          label: "AI-generatable extensions",
          note: "One file, no imports, no build step",
          values: [true, false, false],
        },
        {
          label: "Cloud & virtual filesystems",
          values: ["✓ via modules (WebDAV, …)", "✓ VDFS (core focus)", "Dropbox integration"],
        },
        {
          label: "Native macOS look",
          values: ["✓ Liquid Glass", "Custom cross-platform UI", true],
        },
        { label: "Tabs", values: [true, true, true] },
        {
          label: "Built with",
          values: ["Tauri 2 · Rust · React", "Rust · React", "Native Cocoa"],
        },
        {
          label: "Maturity",
          values: ["New (2026)", "v1 alpha paused; v2 rewrite since 2025", "Mature, since 2001"],
        },
      ],
      footnote:
        "Path Finder pricing and features from cocoatech.io; Spacedrive status and license from its GitHub repository. Both as of June 2026.",
    },
    {
      kind: "grid",
      heading: "Where each one shines",
      intro: "No tool wins everything. Here's the honest fit for each.",
      items: [
        {
          title: "Pick Path Finder if…",
          body: "You want the most battle-tested feature set today and don't mind paying a yearly subscription for closed-source software.",
          badge: "PF",
          color: "#ff9f0a",
        },
        {
          title: "Pick Spacedrive if…",
          body: "You live across Windows, Linux and macOS and want one open-source library indexing every device, and can live with alpha software mid-rewrite.",
          badge: "SD",
          color: "#5ac8fa",
        },
        {
          title: "Pick Mutka if…",
          body: "You want a free, open, macOS explorer you can extend in one file, where the community (or your AI) builds the features you're missing.",
          badge: "M",
          color: "#0a84ff",
        },
      ],
    },
    {
      kind: "callout",
      title: "Free forever isn't a launch promo",
      body: "Mutka is MIT-licensed. The code is public, the app costs nothing, and no feature sits behind a subscription: the community-module architecture only works if everyone can run and extend the same explorer. The author explains [why Mutka is free](/features/free-forever), and [the permission sandbox](/features/safety) is what makes opening it up safe.",
      color: "#30d158",
    },
    {
      kind: "prose",
      heading: "The architectural difference, in one paragraph",
      body: [
        "Path Finder and Spacedrive are both monoliths: every feature they have is one their team wrote, compiled in. Mutka inverts that. The core is a small permission gateway plus infrastructure, and [everything else is a module](/features/modular-architecture): a single ESM file with declared permissions that you can [install live from the manager](/features/extension-manager), write yourself, or have [an AI generate](/features/ai-built-modules). A missing feature in Path Finder is a support ticket; in Mutka it's a file.",
      ],
    },
    {
      kind: "faq",
      heading: "Frequently asked",
      items: [
        {
          q: "Is Mutka really free forever?",
          a: "Yes. Mutka is MIT-licensed open source: the app is free, the code is public, and there is no paid tier. Path Finder costs $29.95/year; Spacedrive is also free and open source (AGPL-3.0).",
        },
        {
          q: "What makes Mutka different from Spacedrive if both are open source?",
          a: "Scope and architecture. Spacedrive is cross-platform and centred on a virtual distributed filesystem that indexes your devices. Mutka is macOS-focused and centred on modularity: every feature is a sandboxed, one-file module anyone can replace or extend. Spacedrive has no third-party extension system.",
        },
        {
          q: "Is Path Finder more powerful than Mutka today?",
          a: "Out of the box, Path Finder ships more built-in power features; it's had a 25-year head start. Mutka's bet is different: a smaller core plus an open module system means the features you need can come from the community (or your AI) instead of one vendor's roadmap.",
        },
        {
          q: "Can I try all three for free?",
          a: "Mutka and Spacedrive are free downloads. Path Finder offers a free trial, then requires the $2.95/month or $29.95/year subscription.",
        },
      ],
    },
    {
      kind: "sources",
      heading: "Sources",
      intro: "Every claim above is checkable against the vendors' own pages.",
      items: [
        {
          label: "Path Finder product page & pricing",
          href: "https://cocoatech.io/product/path-finder/",
          publisher: "Cocoatech",
          note: "Official feature list and the $29.95/year · $2.95/month subscription pricing.",
        },
        {
          label: "Spacedrive repository",
          href: "https://github.com/spacedriveapp/spacedrive",
          publisher: "GitHub",
          note: "Source, AGPL-3.0 license, and development status including the v2 rewrite.",
        },
        {
          label: "Spacedrive v2 documentation",
          href: "https://v2.spacedrive.com/overview/introduction",
          publisher: "Spacedrive",
          note: "The team's own account of the v2 ground-up rewrite started in June 2025.",
        },
        {
          label: "Mutka repository",
          href: "https://github.com/ilianAZZ/mutka",
          publisher: "GitHub",
          note: "Mutka's MIT-licensed source: audit the permission gateway and module system yourself.",
        },
      ],
    },
    {
      kind: "cta",
      heading: "Try the modular one",
      body: "Free, open source, native. And missing features are one module away.",
      color: "#0a84ff",
      links: [
        { label: "Get Mutka, it's free", href: "/", variant: "primary" },
        { label: "Read the architecture", href: "/docs/architecture", variant: "ghost" },
      ],
    },
  ],
};
