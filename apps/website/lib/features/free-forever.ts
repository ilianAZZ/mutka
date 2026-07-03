import type { FeatureArticle } from "./types";

export const FREE: FeatureArticle = {
  slug: "free-forever",
  label: "Free forever",
  title: "Why Mutka is free: no plan, no subscription",
  description:
    "Mutka has no pro tier, no license key and no subscription, and never will. The author on why he gives it away: the app costs nothing to run, and free software is how he learned to love computers.",
  hook: "No pro tier, no license key, no subscription. Donations welcome, never required.",
  topics: ["No subscription", "MIT licensed", "Donations optional"],
  accent: "#ff375f",
  badge: "♥",
  datePublished: "2026-07-03",
  dateModified: "2026-07-03",
  related: ["modular-architecture", "safety", "extension-manager"],
  sections: [
    {
      kind: "hero",
      kicker: "no plan, no subscription",
      title: "Free. Not freemium, not a trial. Just free.",
      subtitle:
        "Every feature of Mutka is free for everyone, forever. There is no pro tier waiting behind a paywall, no license key, no account, no subscription that quietly renews. This page explains why, in my own words, since it's a personal decision as much as a technical one.",
      badges: ["Free forever", "MIT licensed", "No account needed"],
      cta: [
        { label: "Get Mutka", href: "/", variant: "primary" },
        { label: "See how the paid ones compare", href: "/features/compare", variant: "ghost" },
      ],
    },
    {
      kind: "prose",
      heading: "I grew up on free software",
      lede: true,
      body: [
        "I'm simply not used to paying for software; I grew up on the free side of computing. Like a whole generation, I spent years on [WinRAR](https://www.win-rar.com/)'s famous 40-day trial that never quite ended, editing images in [Paint.NET](https://www.getpaint.net/), living on free players, free editors, free tools built by people I'd never meet. I received an enormous amount from that culture without ever being asked for a card number.",
        "Mutka is my turn to give back. I'd rather receive and give for free within a community than sell to it. That's the whole philosophy. The same spirit shapes the architecture: [everything is a module](/features/modular-architecture) precisely so the community can give features to each other, not buy them from me.",
      ],
    },
    {
      kind: "grid",
      heading: "What \"free\" means here",
      intro: "Not a launch promo, not a freemium funnel. The full app, for everyone.",
      items: [
        {
          title: "No subscription",
          body: "Nothing renews, nothing expires. The version you download is yours for good.",
          badge: "∅",
          color: "#ff375f",
        },
        {
          title: "No pro tier",
          body: "There is one Mutka. Every feature ships to everyone, with nothing held back for a paid edition.",
          badge: "1",
          color: "#0a84ff",
        },
        {
          title: "No license key",
          body: "No activation, no seat counting, no email wall. Download, open, use.",
          badge: "⌘",
          color: "#30d158",
        },
        {
          title: "No account",
          body: "Mutka doesn't know who you are and doesn't need to. There's nothing to sign up for.",
          badge: "☺",
          color: "#ff9f0a",
        },
      ],
    },
    {
      kind: "prose",
      heading: "Why I can afford to give it away",
      body: [
        "Honestly? Because Mutka costs me nothing but time. It's a [local-first](https://www.inkandswitch.com/local-first/) desktop app: it runs entirely on your Mac, against your files. There is no server to rent, no infrastructure to keep alive, no per-user cost that grows with downloads. An app with zero marginal cost doesn't need a subscription to survive. Subscriptions exist to feed servers and payrolls, and Mutka has neither.",
        "The [modular architecture](/features/modular-architecture) is the other half of the answer. I don't have to fund a team to build every feature users ask for: the community (or [an AI](/features/ai-built-modules)) can build them as modules, and the [permission sandbox](/features/safety) makes accepting those contributions safe. A product that grows by gift doesn't need a price.",
      ],
    },
    {
      kind: "callout",
      title: "Donations are welcome, never required",
      body: "If Mutka is useful to you and you feel like giving something back, a donation or a [star on GitHub](https://github.com/ilianAZZ/mutka) genuinely makes my day. But nothing in the app will ever ask, nag or unlock. Giving has to stay optional on both sides; that's the point.",
      color: "#ff375f",
    },
    {
      kind: "prose",
      heading: "Open source keeps the promise honest",
      body: [
        "\"Free forever\" is easy to say and easy to walk back, unless you give up the ability to walk it back. Mutka is [MIT-licensed](https://opensource.org/license/mit): the source is public, anyone can build it, fork it, or keep it alive without me. Even in the worst case (I lose interest, I disappear, I sell out), the version you have stays free and the community can carry it on. Compare that with [the subscription-only alternatives](/features/compare), where the app stops working the day you stop paying.",
      ],
    },
    {
      kind: "faq",
      heading: "Frequently asked",
      items: [
        {
          q: "Will there ever be a paid tier or a subscription?",
          a: "No. There's nothing a paid tier could pay for: Mutka has no servers and no staff. The full app is free for everyone, and the MIT license makes that irreversible in practice.",
        },
        {
          q: "How do you make money from Mutka, then?",
          a: "I don't, and that's fine. I'm a senior software engineer and I run other companies; Mutka is what I give back to the community I took so much free software from. Donations are accepted but never required.",
        },
        {
          q: "Doesn't a free app mean I'm the product?",
          a: "Not here. Mutka has no account, no ads and nothing to sell about you. Anonymous usage telemetry exists but is strictly opt-in, and the code is public, so you can verify all of this instead of trusting it.",
        },
        {
          q: "How can I support the project without money?",
          a: "Star the repository, report bugs, tell a friend, or best of all, build a module. A community module is worth more to Mutka than any donation.",
        },
      ],
    },
    {
      kind: "sources",
      intro: "The culture and economics behind the decision, for the curious.",
      items: [
        {
          label: "WinRAR",
          href: "https://www.win-rar.com/",
          publisher: "win.rar GmbH",
          note: "The legendary never-ending trial, and the freeware culture a whole generation (me included) grew up on.",
        },
        {
          label: "Paint.NET",
          href: "https://www.getpaint.net/",
          publisher: "getpaint.net",
          note: "A free image editor that millions of people used instead of Photoshop. Another piece of the free-software ecosystem I grew up on.",
        },
        {
          label: "The MIT License",
          href: "https://opensource.org/license/mit",
          publisher: "Open Source Initiative",
          note: "The license Mutka ships under: the legal mechanism that makes \"free forever\" more than a promise.",
        },
        {
          label: "Local-first software",
          href: "https://www.inkandswitch.com/local-first/",
          publisher: "Ink & Switch",
          note: "The research essay on software that runs on your device instead of someone's server; it's why Mutka has no infrastructure bill.",
        },
        {
          label: "GitHub Sponsors",
          href: "https://docs.github.com/en/sponsors",
          publisher: "GitHub Docs",
          note: "How optional, no-strings funding of open-source work operates.",
        },
      ],
    },
    {
      kind: "cta",
      heading: "Take it, it's yours",
      body: "Download Mutka, use every feature, pay nothing. And if you want to give back, give a module.",
      color: "#ff375f",
      links: [
        { label: "Get Mutka, it's free", href: "/", variant: "primary" },
        { label: "Build a module instead", href: "/docs/modules/writing-a-module", variant: "ghost" },
      ],
    },
  ],
};
