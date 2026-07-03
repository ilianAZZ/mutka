import type { FeatureArticle } from "./types";

export const VFS: FeatureArticle = {
  slug: "virtual-file-system",
  label: "Virtual file systems",
  title: "Mount the cloud as a folder",
  description:
    "A module can serve a whole filesystem that doesn't exist on disk. Claim a URL scheme, answer listing requests, and a remote like WebDAV, S3 or Nextcloud appears as an ordinary Place in the sidebar.",
  hook: "Mount WebDAV, S3 or Nextcloud as a Place in the sidebar - a filesystem that doesn't exist on disk.",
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
        "Not every filesystem is on your disk. A Mutka module can stand in for one entirely - claim a scheme like nextcloud://, answer requests for listings, and Mutka navigates it exactly like a local folder, breadcrumbs and all.",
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
        "Navigation in Mutka is just \"given a path, return its entries.\" Nothing in the core assumes those entries come from your disk - it only assumes something can answer the question.",
        "A virtual-filesystem module is that something. It registers a URL scheme and a listing handler; when you open a path under that scheme, Mutka asks the module instead of the operating system. To the rest of the app, a remote folder and a local one are indistinguishable.",
      ],
    },
    {
      kind: "split",
      heading: "Claim a scheme, serve the entries",
      media: "right",
      visual: "window",
      body: [
        "A module declares a sidebar place pointing at its own scheme - say `nextcloud://` - and a handler that turns a path into a list of `FileItem`s. Mutka renders that list with its normal file view: icons, columns, selection, breadcrumbs.",
        "The entries are fetched over the host-proxied network, gated by the module's [declared network tier](/features/safety) - so a virtual filesystem reaches a remote server without ever getting raw socket access. Its connection settings can be a [declarative form](/features/declarative-ui) in the settings panel.",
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
          body: "The module contributes a sidebar item pointing at its own URL scheme - it shows up as a mount in the Places list.",
          color: "#5ac8fa",
        },
        {
          title: "Answer the path",
          body: "When you navigate into the scheme, Mutka calls the module's listing handler with the path; it fetches the remote directory and returns FileItem entries.",
          color: "#0a84ff",
        },
        {
          title: "Render natively",
          body: "Mutka shows the result in the normal file view - same columns, selection and breadcrumbs as a local folder.",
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
        { title: "Anything listable", body: "A REST API, an archive's contents, a database of blobs - if you can list it, you can mount it.", badge: "+", color: "#30d158" },
      ],
    },
    {
      kind: "faq",
      heading: "Frequently asked",
      items: [
        {
          q: "Does a virtual filesystem download everything first?",
          a: "No. The module answers listing requests on demand - it returns the entries for the path you're viewing, fetched over the host-proxied network when you navigate there.",
        },
        {
          q: "Is a remote folder treated differently from a local one?",
          a: "Not by the UI. Mutka renders virtual listings with the same file view, columns, selection and breadcrumbs as a local directory. The difference lives entirely inside the module.",
        },
        {
          q: "Can a virtual filesystem reach any server it wants?",
          a: "Only within its declared network permission tier. Network access is host-proxied and gated - a module never gets raw socket access, so it can only talk to what it asked for.",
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
          label: "libfuse - Filesystem in Userspace",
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
