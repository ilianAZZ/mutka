import type { FeatureArticle } from "./types";

export const DECLARATIVE: FeatureArticle = {
  slug: "declarative-ui",
  label: "Declarative UI",
  title: "Native UI without shipping a framework",
  description:
    "A sandboxed module can't hand React across a worker boundary - so it describes its UI as data. Mutka renders that JSON natively in Liquid Glass: panels, forms, modals and status-bar items.",
  hook: "Modules paint native panels, forms and status items from pure JSON - no React, no JSX, no markup.",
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
      title: "Modules describe their UI - Mutka draws it",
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
        "A community module lives behind an isolation boundary: no DOM, no document, no way to mount a React tree into Mutka's window. That isolation is [the whole point of the sandbox](/features/safety) - but UI still has to come from somewhere. Everything crossing a worker boundary must survive the [structured clone algorithm](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Structured_clone_algorithm), and a component can't.",
        "So a module never sends UI. It sends a description of UI: a small, serializable `UINode` tree. The host receives that JSON and renders it with its own trusted, on-brand components. The module decides what; Mutka decides how it looks - the same declarative idea behind [SwiftUI](https://developer.apple.com/xcode/swiftui/), applied across a process boundary.",
      ],
    },
    {
      kind: "split",
      heading: "One tree, four surfaces",
      media: "right",
      visual: "window",
      body: [
        "The same `UINode` vocabulary fills every place a module can show UI, so there's only one thing to learn. Declare a panel and fill it from `setup` with `host.ui.render(id, node)`; open a modal with `host.ui.modal(node)`; add a settings section the same way.",
        "Status-bar items are dynamic - upsert one with `host.statusbar.set(item)` and a click can open a popover built from the very same node tree.",
      ],
      bullets: [
        "Side panels - declarative panes docked left or right",
        "Modals & settings sections - same nodes, different surface",
        "Status-bar items with popovers - live, upsertable",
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
          body: "The module builds a UINode tree - a button, a list, a form - and hands it to host.ui.render. Every interactive node carries an action id.",
          color: "#5e5ce6",
        },
        {
          title: "Render",
          body: "The host draws the tree with native Liquid Glass widgets. The module never injects HTML, CSS or components - only JSON crosses the boundary.",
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
        "A form is one `form` node carrying a `FormSchema` - a [JSON-Schema Draft-7](https://json-schema.org/draft-07) subset, the standard wire format. The host renders the inputs, validates, and returns the collected values to your handler.",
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
          a: "Untrusted modules run in an isolated Web Worker with no DOM access - that isolation is what makes a denied permission physically unreachable. A React tree can't cross postMessage, so modules send a serializable UINode tree the host renders instead.",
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
