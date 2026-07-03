import type { FeatureArticle } from "./types";

export const AI: FeatureArticle = {
  slug: "ai-built-modules",
  label: "AI-built modules",
  title: "Modules designed to be built by AI",
  description:
    "A Mutka module is one self-contained file with no imports, no build step and explicit permissions - the perfect shape for a language model to generate. Describe what you want, drop the file in, plug it in.",
  hook: "One file, zero imports, explicit permissions - the perfect shape for an LLM to generate.",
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
        "Because a module is one self-contained file with a tiny declared surface - no imports, no build step, no hidden globals - it's the ideal thing for a language model to generate. Describe a feature, get a working module, plug it in.",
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
        "A module is a single [ESM file](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules) that exports `defineModule({ … })`. It imports nothing, needs no compilation, and reaches the system only through one `host` object - [the same shape every built-in feature uses](/features/modular-architecture). There is barely any surface for the model to get wrong.",
      ],
    },
    {
      kind: "split",
      heading: "Describe it, generate it, drop it in",
      media: "right",
      visual: "ai",
      body: [
        "Tell your AI assistant what you want - \"add a word-count column for .txt files\" - and it can produce a complete, working module in one file. No scaffolding, no wiring, no glue.",
        "Save the result to `~/.mutka/modules/`, enable it in the [manager](/features/extension-manager), and it runs. Because permissions are explicit, the generated module can't quietly overreach beyond what it declared: the [sandbox](/features/safety) holds AI-written code to the same rules as human-written code.",
      ],
      bullets: [
        "One file to generate - nothing to scaffold",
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
        { title: "Nothing to wire up", body: "One file, zero core imports. The model writes the whole module - there's no surrounding project to misconfigure.", badge: "1", color: "#ff9f0a" },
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
          a: "A module is a single file with no imports, no build step and a tiny declared surface - the host object. That minimal, self-contained shape is exactly what language models generate most reliably.",
        },
        {
          q: "Is it safe to run a module an AI wrote?",
          a: "The same permission sandbox applies. A generated module only gets the capabilities it declared, you review them before installing, and untrusted modules run isolated in a Web Worker.",
        },
        {
          q: "Do I need a build step to run a generated module?",
          a: "No. Modules are plain ESM files. Save the generated file to ~/.mutka/modules/ and enable it in the manager - there's nothing to compile.",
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
