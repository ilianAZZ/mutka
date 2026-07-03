import type { FeatureArticle } from "./types";

export const SAFETY: FeatureArticle = {
  slug: "safety",
  label: "Safety",
  title: "Safe by design - the permission sandbox",
  description:
    "Every Mutka module declares the capabilities it needs; anything it didn't ask for is physically unreachable. Untrusted modules run isolated in a Web Worker behind a single permission gateway.",
  hook: "A module only ever gets the access it declared - everything else is denied at the gateway.",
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
        "Installing a third-party module shouldn't mean handing it your whole filesystem. In Mutka a module receives exactly the capabilities it declares - and a denied permission isn't just refused, it's unreachable.",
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
        "Most extensible apps grant plugins the same power as the app itself. A plugin that should only count words can usually also read your SSH keys, phone home, or delete a folder - because nothing stands between it and the system. Even mainstream platforms acknowledge this: [VS Code's own documentation](https://code.visualstudio.com/docs/editor/extension-runtime-security) states that extensions run with the full privileges of the editor.",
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
        "fs:read / fs:write / fs:temp - scoped filesystem access",
        "clipboard:read / clipboard:write - the macOS pasteboard",
        "navigation, dialog, ui, network, storage, secrets",
        "Anything not listed is denied - there is no implicit access",
      ],
    },
    {
      kind: "split",
      heading: "Untrusted code runs in a real sandbox",
      media: "left",
      visual: "gateway",
      body: [
        "Trusted built-ins run in-process for speed. Community modules you install run isolated in a [Web Worker](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API): no DOM, no `invoke`, no reference to the core. Their only line to the system is a `postMessage` channel.",
        "That means a denied capability isn't a polite refusal - the worker has no way to perform it at all. The permission gateway is the single, auditable choke point every privileged call must pass through. You review those permissions in the [extension manager](/features/extension-manager) before anything installs.",
      ],
      cta: [
        { label: "How the sandbox works", href: "/docs/architecture", variant: "primary" },
      ],
    },
    {
      kind: "code",
      heading: "What a blocked call looks like",
      caption: "A module that only declared fs:read cannot write - the gateway throws.",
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
      intro: "Safety in Mutka isn't a setting you can forget to enable - it falls out of the architecture.",
      items: [
        {
          title: "Declared up front",
          body: "Permissions live in the manifest, visible before you install. Nothing is requested silently at runtime.",
          badge: "1",
          color: "#30d158",
        },
        {
          title: "Physically isolated",
          body: "Community modules run in a Web Worker with no system handles - capabilities they lack simply don't exist for them.",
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
      body: "When you install a module, Mutka shows its full permission list and flags the dangerous ones. You see exactly what you're granting - and you can disable or delete the module at any time, live, with no restart.",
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
