// The feature-article registry — pure content, no rendering. Each entry is a
// `FeatureArticle` made of modular `Section`s (see ./types). The route at
// app/features/[slug] looks articles up here; the hub at app/features lists
// them. Adding a feature page = adding one object to this array.

import type { FeatureArticle } from "./types";
import { COMPARE_ARTICLE } from "./compare";

const SAFETY: FeatureArticle = {
  slug: "safety",
  label: "Safety",
  title: "Safe by design — the permission sandbox",
  description:
    "Every Mutka module declares the capabilities it needs; anything it didn't ask for is physically unreachable. Untrusted modules run isolated in a Web Worker behind a single permission gateway.",
  hook: "A module only ever gets the access it declared — everything else is denied at the gateway.",
  topics: ["Permissions", "Web Worker isolation", "One gateway"],
  accent: "#30d158",
  badge: "✓",
  datePublished: "2026-06-27",
  dateModified: "2026-06-30",
  related: ["modular-architecture", "extension-manager", "ai-built-modules"],
  sections: [
    {
      kind: "hero",
      kicker: "deny by default",
      title: "Safe by design",
      subtitle:
        "Installing a third-party module shouldn't mean handing it your whole filesystem. In Mutka a module receives exactly the capabilities it declares — and a denied permission isn't just refused, it's unreachable.",
      badges: ["Permission-sandboxed", "Isolated Web Workers", "One gateway"],
      cta: [
        { label: "Read the permissions docs", href: "/docs/modules/permissions", variant: "primary" },
        { label: "See all features", href: "/features", variant: "ghost" },
      ],
    },
    {
      kind: "prose",
      heading: "The problem with plugins",
      lede: true,
      body: [
        "Most extensible apps grant plugins the same power as the app itself. A plugin that should only count words can usually also read your SSH keys, phone home, or delete a folder — because nothing stands between it and the system. Even mainstream platforms acknowledge this: [VS Code's own documentation](https://code.visualstudio.com/docs/editor/extension-runtime-security) states that extensions run with the full privileges of the editor.",
        "Mutka takes the opposite stance: the classic [principle of least privilege](https://en.wikipedia.org/wiki/Principle_of_least_privilege), applied to a file explorer. The core ships only infrastructure; [every feature is a module](/features/modular-architecture), and every module states up-front the precise capabilities it needs. The system grants those and nothing more.",
      ],
    },
    {
      kind: "split",
      heading: "Permissions are a declared contract",
      media: "right",
      visual: "permissions",
      body: [
        "A module is a single file that exports `defineModule({ id, permissions, … })`. The `permissions` array is the whole story: it's the complete list of what the module is allowed to touch.",
        "When the module calls `host.fs.write()` or `host.net.fetch()`, the gateway checks that call against the declared list. If the matching permission isn't there, the call throws before it ever reaches the system.",
      ],
      bullets: [
        "fs:read / fs:write / fs:temp — scoped filesystem access",
        "clipboard:read / clipboard:write — the macOS pasteboard",
        "navigation, dialog, ui, network, storage, secrets",
        "Anything not listed is denied — there is no implicit access",
      ],
    },
    {
      kind: "split",
      heading: "Untrusted code runs in a real sandbox",
      media: "left",
      visual: "gateway",
      body: [
        "Trusted built-ins run in-process for speed. Community modules you install run isolated in a [Web Worker](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API): no DOM, no `invoke`, no reference to the core. Their only line to the system is a `postMessage` channel.",
        "That means a denied capability isn't a polite refusal — the worker has no way to perform it at all. The permission gateway is the single, auditable choke point every privileged call must pass through. You review those permissions in the [extension manager](/features/extension-manager) before anything installs.",
      ],
      cta: [
        { label: "How the sandbox works", href: "/docs/architecture", variant: "primary" },
      ],
    },
    {
      kind: "code",
      heading: "What a blocked call looks like",
      caption: "A module that only declared fs:read cannot write — the gateway throws.",
      lines: [
        [
          { t: "export default", cls: "tok-key" },
          { t: " defineModule", cls: "tok-fn" },
          { t: "({", cls: "tok-punc" },
        ],
        [
          { t: "  id", cls: "tok-prop" },
          { t: ": ", cls: "tok-punc" },
          { t: '"com.word-count"', cls: "tok-str" },
          { t: ",", cls: "tok-punc" },
        ],
        [
          { t: "  permissions", cls: "tok-prop" },
          { t: ": [", cls: "tok-punc" },
          { t: '"fs:read"', cls: "tok-str" },
          { t: "],", cls: "tok-punc" },
          { t: "   // the whole allow-list", cls: "tok-com" },
        ],
        [
          { t: "  setup", cls: "tok-fn" },
          { t: "(host) {", cls: "tok-punc" },
        ],
        [
          { t: "    host.fs.", cls: "tok-punc" },
          { t: "readDir", cls: "tok-fn" },
          { t: "(path);", cls: "tok-punc" },
          { t: "   // ✓ allowed", cls: "tok-com" },
        ],
        [
          { t: "    host.fs.", cls: "tok-punc" },
          { t: "deleteItem", cls: "tok-fn" },
          { t: "(path);", cls: "tok-punc" },
          { t: "  // ✗ throws: fs:write not granted", cls: "tok-com" },
        ],
        [{ t: "  }", cls: "tok-punc" }],
        [{ t: "});", cls: "tok-punc" }],
      ],
    },
    {
      kind: "grid",
      heading: "Three layers, one guarantee",
      intro: "Safety in Mutka isn't a setting you can forget to enable — it falls out of the architecture.",
      items: [
        {
          title: "Declared up front",
          body: "Permissions live in the manifest, visible before you install. Nothing is requested silently at runtime.",
          badge: "1",
          color: "#30d158",
        },
        {
          title: "Physically isolated",
          body: "Community modules run in a Web Worker with no system handles — capabilities they lack simply don't exist for them.",
          badge: "2",
          color: "#0a84ff",
        },
        {
          title: "Centrally gated",
          body: "One gateway checks every privileged call. To audit what's possible, you read a single file.",
          badge: "3",
          color: "#bf5af2",
        },
      ],
    },
    {
      kind: "callout",
      title: "You approve before anything installs",
      body: "When you install a module, Mutka shows its full permission list and flags the dangerous ones. You see exactly what you're granting — and you can disable or delete the module at any time, live, with no restart.",
      color: "#30d158",
    },
    {
      kind: "faq",
      heading: "Frequently asked",
      items: [
        {
          q: "Can a module access files I didn't open?",
          a: "Only if it declared fs:read or fs:write. Without those permissions the filesystem capabilities are never wired into the module, so the calls don't exist to be made.",
        },
        {
          q: "Can a module phone home or send my data over the network?",
          a: "Not unless it declared the network permission, which is shown in the install review. A module without it has no network capability at all.",
        },
        {
          q: "What stops a malicious module from bypassing the gateway?",
          a: "Untrusted modules run in an isolated Web Worker with no reference to the core, no DOM and no invoke bridge. The only way out is the postMessage channel, and every message is checked against the declared permissions.",
        },
        {
          q: "Can I revoke access after installing?",
          a: "Yes. Disabling a module tears down its worker immediately, and uninstalling removes it from disk. Every change is applied live without restarting the app.",
        },
      ],
    },
    {
      kind: "sources",
      intro: "The ideas behind Mutka's sandbox aren't invented here. They build on well-documented platform primitives and decades of security research.",
      items: [
        {
          label: "Web Workers API",
          href: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API",
          publisher: "MDN Web Docs",
          note: "The browser isolation primitive Mutka uses to run untrusted modules: no DOM, no shared memory, postMessage only.",
        },
        {
          label: "The Protection of Information in Computer Systems",
          href: "https://web.mit.edu/Saltzer/www/publications/protection/",
          publisher: "Saltzer & Schroeder, MIT",
          note: "The 1975 paper that formalized the principle of least privilege Mutka's permission model follows.",
        },
        {
          label: "Declare permissions: Chrome extensions",
          href: "https://developer.chrome.com/docs/extensions/develop/concepts/declare-permissions",
          publisher: "Chrome for Developers",
          note: "Prior art: browser extensions also declare permissions in a manifest reviewed at install time.",
        },
        {
          label: "Tauri security model",
          href: "https://v2.tauri.app/security/",
          publisher: "Tauri",
          note: "The security architecture of the framework Mutka is built on, including its IPC and capability system.",
        },
        {
          label: "Content Security Policy (CSP)",
          href: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP",
          publisher: "MDN Web Docs",
          note: "The mechanism that blocks all native network egress from modules, making host-proxied HTTP the only way out.",
        },
      ],
    },
    {
      kind: "cta",
      heading: "Build something powerful, safely",
      body: "Read how the permission model works, then write your first sandboxed module.",
      color: "#30d158",
      links: [
        { label: "Permissions reference", href: "/docs/modules/permissions", variant: "primary" },
        { label: "Write a module", href: "/docs/modules/writing-a-module", variant: "ghost" },
      ],
    },
  ],
};

const MODULAR: FeatureArticle = {
  slug: "modular-architecture",
  label: "Modular architecture",
  title: "Built entirely out of modules",
  description:
    "Mutka keeps a tiny core and ships every feature — even copy-paste and navigation — as a single-file module. The built-ins and the add-ons you install are written the exact same way.",
  hook: "Even copy-paste and navigation are modules. The core is just infrastructure.",
  topics: ["One format", "Two runtimes", "Zero core imports"],
  accent: "#0a84ff",
  badge: "◍",
  datePublished: "2026-06-27",
  dateModified: "2026-06-30",
  related: ["free-forever", "extension-manager", "safety"],
  sections: [
    {
      kind: "hero",
      kicker: "no fork required",
      title: "A file explorer made of modules",
      subtitle:
        "Mutka's core ships only infrastructure: a registry, an event bus, a shortcut manager and a permission gateway. Every real feature is a module — and anyone can add one without forking the app or touching core code.",
      badges: ["One-file modules", "Zero core imports", "Live enable / disable"],
      cta: [
        { label: "Write your first module", href: "/docs/modules/writing-a-module", variant: "primary" },
        { label: "Read the architecture", href: "/docs/architecture", variant: "ghost" },
      ],
    },
    {
      kind: "prose",
      heading: "The core does almost nothing — on purpose",
      lede: true,
      body: [
        "A smaller core is a more reliable core, in the same [\"do one thing well\" philosophy](http://www.catb.org/~esr/writings/taoup/html/ch01s06.html) that shaped Unix. Mutka's infrastructure layer never contains feature logic: no copy, no rename, no navigate. It provides the seams — a module registry, a typed event bus, a shortcut manager and a [permission-checked gateway](/features/safety) — and gets out of the way.",
        "Everything a user actually does is a module snapping onto those seams. Copy and paste, file creation, tabs, [cloud mounts](/features/virtual-file-system), list columns — all of it lives outside the core, in files that import nothing from Mutka. No other macOS file manager is built this way; [see how Mutka compares](/features/compare).",
      ],
    },
    {
      kind: "split",
      heading: "One format the whole way down",
      media: "right",
      visual: "modules",
      body: [
        "A module is a plain file that exports `defineModule({ id, name, permissions, commands, openHandlers, setup })`. Inside `setup(host)` it receives a `host` object — its only window onto the system.",
        "There is no privileged \"official\" API. The clipboard that ships in the box and a community module you write tonight use the exact same shape. If a built-in can do it, your module can too.",
      ],
      bullets: [
        "Authors import nothing — the host object is the entire surface",
        "Commands bind keyboard shortcuts; open handlers claim file types",
        "[Declarative UI](/features/declarative-ui) lets a module paint panels without React",
      ],
      cta: [{ label: "The defineModule shape", href: "/docs/modules/writing-a-module", variant: "primary" }],
    },
    {
      kind: "steps",
      heading: "One format, two runtimes, one gateway",
      intro: "The entire architecture is three ideas.",
      steps: [
        {
          title: "One format",
          body: "Built-ins and community add-ons are byte-identical: the same defineModule call, the same host object, the same lifecycle.",
          color: "#0a84ff",
        },
        {
          title: "Two runtimes",
          body: "Trusted built-ins run in-process for speed; untrusted modules run isolated in a Web Worker. Same source, swapped in a single line.",
          color: "#ff9f0a",
        },
        {
          title: "One gateway",
          body: "Every host.* call is checked against the module's declared permissions before it can reach the system — for built-ins and community modules alike.",
          color: "#ff375f",
        },
      ],
    },
    {
      kind: "split",
      heading: "Add a feature without touching the app",
      media: "left",
      visual: "window",
      body: [
        "Because features are modules, extending Mutka never means editing core code or rebuilding the app. Drop an `index.js` into `~/.mutka/modules/<id>/` and it's discovered on launch — no App.tsx change, no glue.",
        "A module can claim every `.png` to render thumbnails, add a column of folder sizes, mount WebDAV as a sidebar place, or decode `.sqlite` files into browsable tables — all from outside the repo.",
      ],
    },
    {
      kind: "grid",
      heading: "What modules can build",
      intro: "The core stays small so the interesting ideas can live in modules.",
      items: [
        { title: "SQLite browser", body: "Claims every .sqlite file and renders its tables and rows in the pane.", badge: "SQL", color: "#0a84ff" },
        { title: "Cloud mounts", body: "Mounts WebDAV, S3 or Nextcloud as a Place in the sidebar — a virtual filesystem.", badge: "DAV", color: "#5ac8fa" },
        { title: "Live thumbnails", body: "Swaps native icons for image previews, waveform strips or EXIF badges.", badge: "IMG", color: "#ff375f" },
        { title: "Status-bar stats", body: "Computes folder sizes, duplicates or git status into the status bar.", badge: "∑", color: "#ff9f0a" },
      ],
    },
    {
      kind: "faq",
      heading: "Frequently asked",
      items: [
        {
          q: "Do I have to fork Mutka to add a feature?",
          a: "No. A module is a standalone file that imports nothing from the core. You write it outside the repo and drop it into ~/.mutka/modules/ — the app discovers and registers it on launch.",
        },
        {
          q: "Are built-in features really written the same way as community modules?",
          a: "Yes. Copy-paste, navigation, tabs and file operations all use the same defineModule shape and the same host object a community author uses. There is no special internal API.",
        },
        {
          q: "What's the difference between a built-in and a community module?",
          a: "Only the runtime. Trusted built-ins run in-process; untrusted community modules run isolated in a Web Worker. The source format is identical and both are checked by the same permission gateway.",
        },
      ],
    },
    {
      kind: "sources",
      intro: "Mutka's module system stands on standard web and desktop primitives.",
      items: [
        {
          label: "Tauri 2.0 documentation",
          href: "https://v2.tauri.app/",
          publisher: "Tauri",
          note: "The Rust + WebView framework Mutka is built on: a ~15 MB native binary instead of a bundled browser.",
        },
        {
          label: "JavaScript modules (ESM)",
          href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
          publisher: "MDN Web Docs",
          note: "A Mutka module is one standard ES module file. The format is the platform's, not ours.",
        },
        {
          label: "VS Code Extension API",
          href: "https://code.visualstudio.com/api",
          publisher: "Microsoft",
          note: "The best-known extensible-editor architecture, useful contrast: powerful, but extensions run unsandboxed with full privileges.",
        },
        {
          label: "Basics of the Unix Philosophy",
          href: "http://www.catb.org/~esr/writings/taoup/html/ch01s06.html",
          publisher: "Eric S. Raymond, The Art of Unix Programming",
          note: "The design tradition behind \"a tiny core plus composable parts\".",
        },
      ],
    },
    {
      kind: "cta",
      heading: "Write a module in one file",
      body: "No build step, no core imports, no glue. Just defineModule and a host object.",
      color: "#0a84ff",
      links: [
        { label: "Write your first module", href: "/docs/modules/writing-a-module", variant: "primary" },
        { label: "Browse the docs", href: "/docs", variant: "ghost" },
      ],
    },
  ],
};

const FREE: FeatureArticle = {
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
        { label: "See how the paid ones compare", href: "/compare", variant: "ghost" },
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

const MANAGER: FeatureArticle = {
  slug: "extension-manager",
  label: "Extension manager",
  title: "Install modules in one click",
  description:
    "Browse community modules, review exactly what each one can access, and install it live — no restart. Enable, disable, update or remove any module from one panel.",
  hook: "Browse, review permissions, and install community modules live — no restart.",
  topics: ["Catalog", "Install review", "Live lifecycle"],
  accent: "#bf5af2",
  badge: "⊕",
  datePublished: "2026-06-27",
  dateModified: "2026-06-30",
  related: ["safety", "modular-architecture", "ai-built-modules"],
  sections: [
    {
      kind: "hero",
      kicker: "live, no restart",
      title: "The extension manager",
      subtitle:
        "Mutka has a built-in panel for discovering, installing and managing modules. Every change — install, enable, disable, uninstall — takes effect immediately, with no restart and no config files to edit by hand.",
      badges: ["Browse the catalog", "Permission review", "One-click install"],
      cta: [
        { label: "Publishing a module", href: "/docs/modules/publishing-a-module", variant: "primary" },
        { label: "See all features", href: "/features", variant: "ghost" },
      ],
    },
    {
      kind: "prose",
      heading: "Everything you install, in one place",
      lede: true,
      body: [
        "The Modules overlay lists every module you have — built-in and community — with a live toggle for each. Disable one and its worker is torn down on the spot; re-enable it and it spins back up. Nothing requires relaunching the app.",
        "New modules come from the community catalog. Browse it, pick one, and Mutka downloads and validates it in a throwaway worker before anything touches your disk.",
      ],
    },
    {
      kind: "split",
      heading: "Review permissions before you trust it",
      media: "right",
      visual: "manager",
      body: [
        "Installing isn't blind. Before a module is written to disk, Mutka shows an install review: the module's identity, what it does, and the full list of permissions it requests — with the dangerous ones flagged.",
        "You decide with the facts in front of you. The same permissions you approve here are the only ones the [permission gateway](/features/safety) will ever honour for that module.",
      ],
      bullets: [
        "Full permission list, dangerous ones highlighted",
        "Validated in an isolated worker before install",
        "Approve, then it's written to ~/.mutka/modules/",
      ],
      cta: [{ label: "How permissions work", href: "/docs/modules/permissions", variant: "primary" }],
    },
    {
      kind: "steps",
      heading: "From catalog to running, in four steps",
      steps: [
        { title: "Browse", body: "Open the Modules panel and explore the community catalog of available modules.", color: "#bf5af2" },
        { title: "Review", body: "Mutka downloads and validates the module, then shows its permissions for your approval.", color: "#0a84ff" },
        { title: "Install", body: "On approval the module is written to ~/.mutka/modules/ and registered live.", color: "#30d158" },
        { title: "Manage", body: "Enable, disable, update or uninstall any module later — every change is instant.", color: "#ff9f0a" },
      ],
    },
    {
      kind: "grid",
      heading: "Full lifecycle control",
      intro: "The manager owns a module from install to removal.",
      items: [
        { title: "Enable / disable", body: "Toggle any module on or off live; disabling terminates its worker immediately.", badge: "⏻", color: "#30d158" },
        { title: "Install from catalog", body: "Download, validate and register a community module in one approved click.", badge: "⊕", color: "#bf5af2" },
        { title: "Uninstall", body: "Remove a module and its files from disk; the app updates without a restart.", badge: "⊖", color: "#ff375f" },
        { title: "Persisted state", body: "Your enabled set and install metadata are saved, so your setup survives relaunches.", badge: "⤓", color: "#0a84ff" },
      ],
    },
    {
      kind: "callout",
      title: "Nothing runs that you didn't approve",
      body: "A module is only registered after you've seen its permissions and accepted them. Until then it lives in a throwaway validation worker that can't touch your system.",
      color: "#bf5af2",
    },
    {
      kind: "faq",
      heading: "Frequently asked",
      items: [
        {
          q: "Do I need to restart Mutka after installing a module?",
          a: "No. Installing, enabling, disabling and uninstalling all take effect live. The manager spins workers up and tears them down on the fly.",
        },
        {
          q: "Where do community modules come from?",
          a: "From the community catalog. Mutka resolves and validates each module in an isolated worker before showing you the install review and writing anything to disk.",
        },
        {
          q: "Can I see what a module can access before installing?",
          a: "Yes — that's the whole point of the install review. It lists every permission the module requests and flags the dangerous ones so you can decide with full information.",
        },
        {
          q: "Where are installed modules stored?",
          a: "Each module lives in ~/.mutka/modules/<id>/index.js, and your enabled/disabled state plus install metadata are kept in ~/.mutka/config.json.",
        },
      ],
    },
    {
      kind: "sources",
      intro: "Install review, marketplace trust and live extension lifecycles are well-studied problems.",
      items: [
        {
          label: "Chrome Web Store review process",
          href: "https://developer.chrome.com/docs/webstore/review-process",
          publisher: "Chrome for Developers",
          note: "How the largest extension store gates what ships: review plus declared permissions, the model Mutka's install review mirrors locally.",
        },
        {
          label: "Extension Marketplace",
          href: "https://code.visualstudio.com/docs/editor/extension-marketplace",
          publisher: "Microsoft, VS Code docs",
          note: "The reference UX for browsing, installing and managing editor extensions from a single panel.",
        },
        {
          label: "About supply chain security",
          href: "https://docs.github.com/en/code-security/supply-chain-security/understanding-your-software-supply-chain/about-supply-chain-security",
          publisher: "GitHub Docs",
          note: "Why validating third-party code before it runs matters, which is what Mutka does in a throwaway worker.",
        },
      ],
    },
    {
      kind: "cta",
      heading: "Ready to publish your own?",
      body: "Build a module, then share it with the community catalog.",
      color: "#bf5af2",
      links: [
        { label: "Publishing a module", href: "/docs/modules/publishing-a-module", variant: "primary" },
        { label: "Write a module", href: "/docs/modules/writing-a-module", variant: "ghost" },
      ],
    },
  ],
};

const AI: FeatureArticle = {
  slug: "ai-built-modules",
  label: "AI-built modules",
  title: "Modules designed to be built by AI",
  description:
    "A Mutka module is one self-contained file with no imports, no build step and explicit permissions — the perfect shape for a language model to generate. Describe what you want, drop the file in, plug it in.",
  hook: "One file, zero imports, explicit permissions — the perfect shape for an LLM to generate.",
  topics: ["LLM-friendly", "No build step", "Prompt to module"],
  accent: "#ff9f0a",
  badge: "✦",
  datePublished: "2026-06-27",
  dateModified: "2026-06-30",
  related: ["modular-architecture", "safety", "extension-manager"],
  sections: [
    {
      kind: "hero",
      kicker: "built for the AI era",
      title: "Modules built by AI",
      subtitle:
        "Because a module is one self-contained file with a tiny declared surface — no imports, no build step, no hidden globals — it's the ideal thing for a language model to generate. Describe a feature, get a working module, plug it in.",
      badges: ["One file", "Zero core imports", "Explicit permissions"],
      cta: [
        { label: "Write a module", href: "/docs/modules/writing-a-module", variant: "primary" },
        { label: "See all features", href: "/features", variant: "ghost" },
      ],
    },
    {
      kind: "prose",
      heading: "The shape an LLM loves",
      lede: true,
      body: [
        "Generating code for a sprawling plugin API is hard: an AI has to know dozens of imports, a build configuration and the hidden conventions of a codebase. Mutka removes all of that.",
        "A module is a single [ESM file](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules) that exports `defineModule({ … })`. It imports nothing, needs no compilation, and reaches the system only through one `host` object — [the same shape every built-in feature uses](/features/modular-architecture). There is barely any surface for the model to get wrong.",
      ],
    },
    {
      kind: "split",
      heading: "Describe it, generate it, drop it in",
      media: "right",
      visual: "ai",
      body: [
        "Tell your AI assistant what you want — \"add a word-count column for .txt files\" — and it can produce a complete, working module in one file. No scaffolding, no wiring, no glue.",
        "Save the result to `~/.mutka/modules/`, enable it in the [manager](/features/extension-manager), and it runs. Because permissions are explicit, the generated module can't quietly overreach beyond what it declared: the [sandbox](/features/safety) holds AI-written code to the same rules as human-written code.",
      ],
      bullets: [
        "One file to generate — nothing to scaffold",
        "Explicit permissions keep generated code honest",
        "The same shape powers every built-in feature",
      ],
      cta: [{ label: "Writing a module", href: "/docs/modules/writing-a-module", variant: "primary" }],
    },
    {
      kind: "code",
      heading: "A prompt becomes a module",
      caption: "\"Write a Mutka module that adds a Word count column for .txt files.\"",
      lines: [
        [
          { t: "export default", cls: "tok-key" },
          { t: " defineModule", cls: "tok-fn" },
          { t: "({", cls: "tok-punc" },
        ],
        [
          { t: "  id", cls: "tok-prop" },
          { t: ": ", cls: "tok-punc" },
          { t: '"ai.wordcount"', cls: "tok-str" },
          { t: ",", cls: "tok-punc" },
        ],
        [
          { t: "  permissions", cls: "tok-prop" },
          { t: ": [", cls: "tok-punc" },
          { t: '"fs:read"', cls: "tok-str" },
          { t: "],", cls: "tok-punc" },
        ],
        [
          { t: "  setup", cls: "tok-fn" },
          { t: "(host) {", cls: "tok-punc" },
        ],
        [
          { t: "    host.columns.", cls: "tok-punc" },
          { t: "add", cls: "tok-fn" },
          { t: "(", cls: "tok-punc" },
          { t: '"Words"', cls: "tok-str" },
          { t: ", readWords);", cls: "tok-punc" },
        ],
        [{ t: "  }", cls: "tok-punc" }],
        [{ t: "});", cls: "tok-punc" }],
      ],
    },
    {
      kind: "grid",
      heading: "Why generated modules just work",
      items: [
        { title: "Nothing to wire up", body: "One file, zero core imports. The model writes the whole module — there's no surrounding project to misconfigure.", badge: "1", color: "#ff9f0a" },
        { title: "Can't overreach", body: "Permissions are explicit and gated, so even an over-eager generation is held to what it declared.", badge: "2", color: "#30d158" },
        { title: "Identical to built-ins", body: "The same shape powers copy-paste and navigation, so the model is targeting a proven, well-documented API.", badge: "3", color: "#0a84ff" },
      ],
    },
    {
      kind: "faq",
      heading: "Frequently asked",
      items: [
        {
          q: "Why are Mutka modules well suited to AI generation?",
          a: "A module is a single file with no imports, no build step and a tiny declared surface — the host object. That minimal, self-contained shape is exactly what language models generate most reliably.",
        },
        {
          q: "Is it safe to run a module an AI wrote?",
          a: "The same permission sandbox applies. A generated module only gets the capabilities it declared, you review them before installing, and untrusted modules run isolated in a Web Worker.",
        },
        {
          q: "Do I need a build step to run a generated module?",
          a: "No. Modules are plain ESM files. Save the generated file to ~/.mutka/modules/ and enable it in the manager — there's nothing to compile.",
        },
      ],
    },
    {
      kind: "sources",
      intro: "Why small, self-contained targets are what code-generating models do best.",
      items: [
        {
          label: "Building effective agents",
          href: "https://www.anthropic.com/engineering/building-effective-agents",
          publisher: "Anthropic",
          note: "Anthropic's engineering guidance: simple, well-scoped interfaces are what LLM-driven coding handles most reliably.",
        },
        {
          label: "GitHub Copilot documentation",
          href: "https://docs.github.com/en/copilot",
          publisher: "GitHub Docs",
          note: "The mainstream AI pair-programmer, the kind of tool a one-file module format is designed to meet halfway.",
        },
        {
          label: "JavaScript modules (ESM)",
          href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
          publisher: "MDN Web Docs",
          note: "The standard format a generated Mutka module targets: no bundler, no transpiler, no lock-in.",
        },
      ],
    },
    {
      kind: "cta",
      heading: "Generate your first module",
      body: "Open the writing guide, hand it to your AI, and plug the result in.",
      color: "#ff9f0a",
      links: [
        { label: "Write a module", href: "/docs/modules/writing-a-module", variant: "primary" },
        { label: "Browse the docs", href: "/docs", variant: "ghost" },
      ],
    },
  ],
};

const DECLARATIVE: FeatureArticle = {
  slug: "declarative-ui",
  label: "Declarative UI",
  title: "Native UI without shipping a framework",
  description:
    "A sandboxed module can't hand React across a worker boundary — so it describes its UI as data. Mutka renders that JSON natively in Liquid Glass: panels, forms, modals and status-bar items.",
  hook: "Modules paint native panels, forms and status items from pure JSON — no React, no JSX, no markup.",
  topics: ["UINode tree", "JSON-Schema forms", "Liquid Glass"],
  accent: "#5e5ce6",
  badge: "▦",
  datePublished: "2026-06-28",
  dateModified: "2026-06-30",
  related: ["modular-architecture", "safety", "virtual-file-system"],
  sections: [
    {
      kind: "hero",
      kicker: "UI as data",
      title: "Modules describe their UI — Mutka draws it",
      subtitle:
        "An untrusted module runs in a Web Worker, so it can never hand a React component across the boundary. Instead it sends a serializable tree of nodes, and the host renders them with the same native Liquid Glass widgets the core uses. Modules ship logic, not markup.",
      badges: ["No React in modules", "No injected CSS", "Native widgets"],
      cta: [
        { label: "Read the declarative-UI docs", href: "/docs/modules/declarative-ui", variant: "primary" },
        { label: "See all features", href: "/features", variant: "ghost" },
      ],
    },
    {
      kind: "prose",
      heading: "You can't postMessage a component",
      lede: true,
      body: [
        "A community module lives behind an isolation boundary: no DOM, no document, no way to mount a React tree into Mutka's window. That isolation is [the whole point of the sandbox](/features/safety) — but UI still has to come from somewhere. Everything crossing a worker boundary must survive the [structured clone algorithm](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Structured_clone_algorithm), and a component can't.",
        "So a module never sends UI. It sends a description of UI: a small, serializable `UINode` tree. The host receives that JSON and renders it with its own trusted, on-brand components. The module decides what; Mutka decides how it looks — the same declarative idea behind [SwiftUI](https://developer.apple.com/xcode/swiftui/), applied across a process boundary.",
      ],
    },
    {
      kind: "split",
      heading: "One tree, four surfaces",
      media: "right",
      visual: "window",
      body: [
        "The same `UINode` vocabulary fills every place a module can show UI, so there's only one thing to learn. Declare a panel and fill it from `setup` with `host.ui.render(id, node)`; open a modal with `host.ui.modal(node)`; add a settings section the same way.",
        "Status-bar items are dynamic — upsert one with `host.statusbar.set(item)` and a click can open a popover built from the very same node tree.",
      ],
      bullets: [
        "Side panels — declarative panes docked left or right",
        "Modals & settings sections — same nodes, different surface",
        "Status-bar items with popovers — live, upsertable",
      ],
      cta: [{ label: "The UINode reference", href: "/docs/modules/declarative-ui", variant: "primary" }],
    },
    {
      kind: "steps",
      heading: "How a click gets back to the module",
      intro: "Rendering is one half; interaction is the other.",
      steps: [
        {
          title: "Describe",
          body: "The module builds a UINode tree — a button, a list, a form — and hands it to host.ui.render. Every interactive node carries an action id.",
          color: "#5e5ce6",
        },
        {
          title: "Render",
          body: "The host draws the tree with native Liquid Glass widgets. The module never injects HTML, CSS or components — only JSON crosses the boundary.",
          color: "#0a84ff",
        },
        {
          title: "Route back",
          body: "When the user clicks or submits, the host routes the event by its action id back into the module's runtime, where the handler you registered with host.onUIEvent runs.",
          color: "#30d158",
        },
      ],
    },
    {
      kind: "split",
      heading: "Forms are just a schema",
      media: "left",
      visual: "manager",
      body: [
        "A form is one `form` node carrying a `FormSchema` — a [JSON-Schema Draft-7](https://json-schema.org/draft-07) subset, the standard wire format. The host renders the inputs, validates, and returns the collected values to your handler.",
        "Authors can generate that schema from [zod](https://zod.dev) (`z.toJSONSchema()`); the host never imports zod, it just reads the schema. You describe the fields; Mutka builds the native form.",
      ],
    },
    {
      kind: "grid",
      heading: "What modules render this way",
      intro: "Real dev-modules already use the declarative surface end to end.",
      items: [
        { title: "Settings panes", body: "The WebDAV module renders its whole connection form as a declarative settings section.", badge: "⚙", color: "#5e5ce6" },
        { title: "Inspector panels", body: "Folder Inspector fills a side pane with a live, declarative summary of the current directory.", badge: "▦", color: "#0a84ff" },
        { title: "Status items", body: "Dir Stats upserts a status-bar item whose popover is built from the same node tree.", badge: "∑", color: "#ff9f0a" },
        { title: "Modals", body: "Any module can pop a Liquid Glass modal with host.ui.modal(node) and close it with null.", badge: "❏", color: "#30d158" },
      ],
    },
    {
      kind: "faq",
      heading: "Frequently asked",
      items: [
        {
          q: "Why can't modules just use React?",
          a: "Untrusted modules run in an isolated Web Worker with no DOM access — that isolation is what makes a denied permission physically unreachable. A React tree can't cross postMessage, so modules send a serializable UINode tree the host renders instead.",
        },
        {
          q: "Can a module inject custom CSS or HTML?",
          a: "No. Only JSON crosses the boundary. The host renders every node with its own trusted Liquid Glass components, so modules can't break the look or smuggle in markup.",
        },
        {
          q: "How do forms work without a UI framework?",
          a: "A form node carries a JSON-Schema (Draft-7 subset). The host renders the fields, validates input and returns the values. You can author the schema by hand or generate it from zod.",
        },
      ],
    },
    {
      kind: "sources",
      intro: "The standards and prior art behind UI-as-data.",
      items: [
        {
          label: "Structured clone algorithm",
          href: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Structured_clone_algorithm",
          publisher: "MDN Web Docs",
          note: "The rule that defines what can cross a worker boundary, and why a UINode tree can but a React component can't.",
        },
        {
          label: "JSON Schema Draft-07",
          href: "https://json-schema.org/draft-07",
          publisher: "JSON Schema",
          note: "The standard Mutka's FormSchema is a subset of: forms are described in an open wire format, not a proprietary one.",
        },
        {
          label: "SwiftUI",
          href: "https://developer.apple.com/xcode/swiftui/",
          publisher: "Apple Developer",
          note: "Apple's declarative-UI framework, the design lineage of describing interfaces as data.",
        },
        {
          label: "Zod",
          href: "https://zod.dev",
          publisher: "zod.dev",
          note: "The TypeScript schema library module authors can use to generate their form schemas.",
        },
      ],
    },
    {
      kind: "cta",
      heading: "Paint a panel without a framework",
      body: "Describe your UI as nodes and let Mutka render it natively.",
      color: "#5e5ce6",
      links: [
        { label: "Read the declarative-UI docs", href: "/docs/modules/declarative-ui", variant: "primary" },
        { label: "Write your first module", href: "/docs/modules/writing-a-module", variant: "ghost" },
      ],
    },
  ],
};

const VFS: FeatureArticle = {
  slug: "virtual-file-system",
  label: "Virtual file systems",
  title: "Mount the cloud as a folder",
  description:
    "A module can serve a whole filesystem that doesn't exist on disk. Claim a URL scheme, answer listing requests, and a remote like WebDAV, S3 or Nextcloud appears as an ordinary Place in the sidebar.",
  hook: "Mount WebDAV, S3 or Nextcloud as a Place in the sidebar — a filesystem that doesn't exist on disk.",
  topics: ["URL schemes", "Sidebar Places", "Remote listings"],
  accent: "#5ac8fa",
  badge: "☁",
  datePublished: "2026-06-28",
  dateModified: "2026-06-30",
  related: ["modular-architecture", "declarative-ui", "safety"],
  sections: [
    {
      kind: "hero",
      kicker: "browse anything",
      title: "A folder that lives somewhere else",
      subtitle:
        "Not every filesystem is on your disk. A Mutka module can stand in for one entirely — claim a scheme like nextcloud://, answer requests for listings, and Mutka navigates it exactly like a local folder, breadcrumbs and all.",
      badges: ["WebDAV / S3 / Nextcloud", "Sidebar Places", "Same navigation"],
      cta: [
        { label: "Read the virtual-FS docs", href: "/docs/modules/virtual-file-system", variant: "primary" },
        { label: "See all features", href: "/features", variant: "ghost" },
      ],
    },
    {
      kind: "prose",
      heading: "The explorer doesn't care where files live",
      lede: true,
      body: [
        "Navigation in Mutka is just \"given a path, return its entries.\" Nothing in the core assumes those entries come from your disk — it only assumes something can answer the question.",
        "A virtual-filesystem module is that something. It registers a URL scheme and a listing handler; when you open a path under that scheme, Mutka asks the module instead of the operating system. To the rest of the app, a remote folder and a local one are indistinguishable.",
      ],
    },
    {
      kind: "split",
      heading: "Claim a scheme, serve the entries",
      media: "right",
      visual: "window",
      body: [
        "A module declares a sidebar place pointing at its own scheme — say `nextcloud://` — and a handler that turns a path into a list of `FileItem`s. Mutka renders that list with its normal file view: icons, columns, selection, breadcrumbs.",
        "The entries are fetched over the host-proxied network, gated by the module's [declared network tier](/features/safety) — so a virtual filesystem reaches a remote server without ever getting raw socket access. Its connection settings can be a [declarative form](/features/declarative-ui) in the settings panel.",
      ],
      bullets: [
        "One sidebar Place per mount, grouped under its own category",
        "Listings returned as ordinary FileItem entries",
        "Network access is permission-gated, never raw",
      ],
      cta: [{ label: "How listings work", href: "/docs/modules/virtual-file-system", variant: "primary" }],
    },
    {
      kind: "steps",
      heading: "From sidebar click to remote listing",
      intro: "Three steps, all inside one module file.",
      steps: [
        {
          title: "Register a Place",
          body: "The module contributes a sidebar item pointing at its own URL scheme — it shows up as a mount in the Places list.",
          color: "#5ac8fa",
        },
        {
          title: "Answer the path",
          body: "When you navigate into the scheme, Mutka calls the module's listing handler with the path; it fetches the remote directory and returns FileItem entries.",
          color: "#0a84ff",
        },
        {
          title: "Render natively",
          body: "Mutka shows the result in the normal file view — same columns, selection and breadcrumbs as a local folder.",
          color: "#30d158",
        },
      ],
    },
    {
      kind: "grid",
      heading: "What you can mount",
      intro: "Any backend you can list over the network can become a Place.",
      items: [
        { title: "WebDAV", body: "The com.webdav dev-module mounts a WebDAV share as a browsable Place, settings UI included.", badge: "DAV", color: "#5ac8fa" },
        { title: "Nextcloud", body: "Point the same module at a Nextcloud endpoint and your cloud files show up in the sidebar.", badge: "☁", color: "#0a84ff" },
        { title: "Object storage", body: "An S3-style bucket can be listed and browsed like any other folder.", badge: "S3", color: "#ff9f0a" },
        { title: "Anything listable", body: "A REST API, an archive's contents, a database of blobs — if you can list it, you can mount it.", badge: "+", color: "#30d158" },
      ],
    },
    {
      kind: "faq",
      heading: "Frequently asked",
      items: [
        {
          q: "Does a virtual filesystem download everything first?",
          a: "No. The module answers listing requests on demand — it returns the entries for the path you're viewing, fetched over the host-proxied network when you navigate there.",
        },
        {
          q: "Is a remote folder treated differently from a local one?",
          a: "Not by the UI. Mutka renders virtual listings with the same file view, columns, selection and breadcrumbs as a local directory. The difference lives entirely inside the module.",
        },
        {
          q: "Can a virtual filesystem reach any server it wants?",
          a: "Only within its declared network permission tier. Network access is host-proxied and gated — a module never gets raw socket access, so it can only talk to what it asked for.",
        },
      ],
    },
    {
      kind: "sources",
      intro: "The protocols and prior art a virtual-filesystem module builds on.",
      items: [
        {
          label: "RFC 4918: HTTP Extensions for WebDAV",
          href: "https://datatracker.ietf.org/doc/html/rfc4918",
          publisher: "IETF",
          note: "The WebDAV standard the com.webdav dev-module speaks to list and browse remote shares.",
        },
        {
          label: "Amazon S3 ListObjectsV2 API",
          href: "https://docs.aws.amazon.com/AmazonS3/latest/API/API_ListObjectsV2.html",
          publisher: "AWS Documentation",
          note: "The listing call an S3-style mount is built on: one HTTP request per directory view.",
        },
        {
          label: "Accessing Nextcloud files via WebDAV",
          href: "https://docs.nextcloud.com/server/latest/user_manual/en/files/access_webdav.html",
          publisher: "Nextcloud Docs",
          note: "How a self-hosted Nextcloud exposes files over WebDAV, which is exactly what a Mutka mount consumes.",
        },
        {
          label: "libfuse — Filesystem in Userspace",
          href: "https://github.com/libfuse/libfuse",
          publisher: "GitHub",
          note: "The classic prior art for user-space virtual filesystems; Mutka moves the same idea into a sandboxed module.",
        },
      ],
    },
    {
      kind: "cta",
      heading: "Mount a remote as a Place",
      body: "Claim a scheme, return listings, and the cloud becomes a folder.",
      color: "#5ac8fa",
      links: [
        { label: "Read the virtual-FS docs", href: "/docs/modules/virtual-file-system", variant: "primary" },
        { label: "Write your first module", href: "/docs/modules/writing-a-module", variant: "ghost" },
      ],
    },
  ],
};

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
