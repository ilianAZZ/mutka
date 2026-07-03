import { Fragment } from "react";
import Link from "next/link";

// Renders the tiny inline-markdown subset used by article copy: `code` spans
// and [label](href) links. Internal hrefs (starting with "/") become client
// <Link>s so articles can cross-reference each other; external ones open in a
// new tab with an ↗ marker and are treated as cited sources.

const TOKEN = /(`[^`]+`|\[[^\]]+\]\([^()\s]+\))/g;
const LINK = /^\[([^\]]+)\]\(([^()\s]+)\)$/;

export function Inline({ text }: { text: string }) {
  return (
    <>
      {text.split(TOKEN).map((part, i) => {
        if (part.startsWith("`") && part.endsWith("`")) {
          return <code key={i}>{part.slice(1, -1)}</code>;
        }
        const m = LINK.exec(part);
        if (m) {
          const [, label, href] = m;
          if (href.startsWith("/")) {
            return (
              <Link key={i} href={href} className="ft-link">
                {label}
              </Link>
            );
          }
          return (
            <a
              key={i}
              href={href}
              className="ft-link ft-link--ext"
              target="_blank"
              rel="noopener noreferrer"
            >
              {label}
            </a>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

/** Strips the inline markup for plain-text consumers (JSON-LD, meta tags). */
export function stripInline(text: string): string {
  return text
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\[([^\]]+)\]\([^()\s]+\)/g, "$1");
}
