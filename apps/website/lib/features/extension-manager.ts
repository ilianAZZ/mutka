import type { FeatureArticle } from "./types";

export const MANAGER: FeatureArticle = {
  slug: "extension-manager",
  label: "Extension manager",
  title: "Install modules in one click",
  description:
    "Browse community modules, review exactly what each one can access, and install it live - no restart. Enable, disable, update or remove any module from one panel.",
  hook: "Browse, review permissions, and install community modules live - no restart.",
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
        "Mutka has a built-in panel for discovering, installing and managing modules. Every change - install, enable, disable, uninstall - takes effect immediately, with no restart and no config files to edit by hand.",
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
        "The Modules overlay lists every module you have - built-in and community - with a live toggle for each. Disable one and its worker is torn down on the spot; re-enable it and it spins back up. Nothing requires relaunching the app.",
        "New modules come from the community catalog. Browse it, pick one, and Mutka downloads and validates it in a throwaway worker before anything touches your disk.",
      ],
    },
    {
      kind: "split",
      heading: "Review permissions before you trust it",
      media: "right",
      visual: "manager",
      body: [
        "Installing isn't blind. Before a module is written to disk, Mutka shows an install review: the module's identity, what it does, and the full list of permissions it requests - with the dangerous ones flagged.",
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
        { title: "Manage", body: "Enable, disable, update or uninstall any module later - every change is instant.", color: "#ff9f0a" },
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
          a: "Yes - that's the whole point of the install review. It lists every permission the module requests and flags the dangerous ones so you can decide with full information.",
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
