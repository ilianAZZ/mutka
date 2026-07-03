import type { FeatureArticle } from "./types";

export const MODULAR: FeatureArticle = {
  slug: "modular-architecture",
  label: "Modular architecture",
  title: "Built entirely out of modules",
  description:
    "Mutka keeps a tiny core and ships every feature - even copy-paste and navigation - as a single-file module. The built-ins and the add-ons you install are written the exact same way.",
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
        "Mutka's core ships only infrastructure: a registry, an event bus, a shortcut manager and a permission gateway. Every real feature is a module - and anyone can add one without forking the app or touching core code.",
      badges: ["One-file modules", "Zero core imports", "Live enable / disable"],
      cta: [
        { label: "Write your first module", href: "/docs/modules/writing-a-module", variant: "primary" },
        { label: "Read the architecture", href: "/docs/architecture", variant: "ghost" },
      ],
    },
    {
      kind: "prose",
      heading: "The core does almost nothing - on purpose",
      lede: true,
      body: [
        "A smaller core is a more reliable core, in the same [\"do one thing well\" philosophy](http://www.catb.org/~esr/writings/taoup/html/ch01s06.html) that shaped Unix. Mutka's infrastructure layer never contains feature logic: no copy, no rename, no navigate. It provides the seams - a module registry, a typed event bus, a shortcut manager and a [permission-checked gateway](/features/safety) - and gets out of the way.",
        "Everything a user actually does is a module snapping onto those seams. Copy and paste, file creation, tabs, [cloud mounts](/features/virtual-file-system), list columns - all of it lives outside the core, in files that import nothing from Mutka. No other macOS file manager is built this way; [see how Mutka compares](/features/compare).",
      ],
    },
    {
      kind: "split",
      heading: "One format the whole way down",
      media: "right",
      visual: "modules",
      body: [
        "A module is a plain file that exports `defineModule({ id, name, permissions, commands, openHandlers, setup })`. Inside `setup(host)` it receives a `host` object - its only window onto the system.",
        "There is no privileged \"official\" API. The clipboard that ships in the box and a community module you write tonight use the exact same shape. If a built-in can do it, your module can too.",
      ],
      bullets: [
        "Authors import nothing - the host object is the entire surface",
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
          body: "Every host.* call is checked against the module's declared permissions before it can reach the system - for built-ins and community modules alike.",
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
        "Because features are modules, extending Mutka never means editing core code or rebuilding the app. Drop an `index.js` into `~/.mutka/modules/<id>/` and it's discovered on launch - no App.tsx change, no glue.",
        "A module can claim every `.png` to render thumbnails, add a column of folder sizes, mount WebDAV as a sidebar place, or decode `.sqlite` files into browsable tables - all from outside the repo.",
      ],
    },
    {
      kind: "grid",
      heading: "What modules can build",
      intro: "The core stays small so the interesting ideas can live in modules.",
      items: [
        { title: "SQLite browser", body: "Claims every .sqlite file and renders its tables and rows in the pane.", badge: "SQL", color: "#0a84ff" },
        { title: "Cloud mounts", body: "Mounts WebDAV, S3 or Nextcloud as a Place in the sidebar - a virtual filesystem.", badge: "DAV", color: "#5ac8fa" },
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
          a: "No. A module is a standalone file that imports nothing from the core. You write it outside the repo and drop it into ~/.mutka/modules/ - the app discovers and registers it on launch.",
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
