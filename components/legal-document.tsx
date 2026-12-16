import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

/** One piece of a legal page. Text supports [TODO: ...] and [label](url). */
type LegalBlock =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

/**
 * Parses the small Markdown subset the legal pages are written in. Blocks
 * are separated by a blank line: "## " headings, "- " lists, "| a | b |"
 * tables (the "| --- |" row is skipped) and plain paragraphs.
 */
function parseLegalMarkdown(source: string): LegalBlock[] {
  const cells = (line: string) =>
    line
      .replace(/^\||\|$/g, "")
      .split("|")
      .map((cell) => cell.trim());

  return source
    .trim()
    .split(/\n\s*\n/)
    .map((chunk): LegalBlock => {
      const lines = chunk.split("\n").map((line) => line.trim());
      if (lines[0].startsWith("## ")) {
        return { type: "h2", text: lines[0].slice(3) };
      }
      if (lines.every((line) => line.startsWith("- "))) {
        return { type: "ul", items: lines.map((line) => line.slice(2)) };
      }
      if (lines.every((line) => line.startsWith("|"))) {
        const [head, , ...rows] = lines;
        return { type: "table", head: cells(head), rows: rows.map(cells) };
      }
      return { type: "p", text: lines.join(" ") };
    });
}

// Splits text into plain text, [TODO: ...] markers and [label](url) links.
// URLs are absolute (https://…), e-mail (mailto:…) or internal paths (/privacidade).
const INLINE =
  /(\[TODO:[^\]]*\]|\[[^\]]+\]\((?:https?:\/\/|mailto:|\/)[^)\s]*\))/g;
const LINK = /^\[([^\]]+)\]\(((?:https?:\/\/|mailto:|\/)[^)\s]*)\)$/;

const linkClass =
  "text-brand underline underline-offset-2 hover:text-foreground focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function Inline({ text }: { text: string }) {
  const parts = text.split(INLINE);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("[TODO:")) {
          return (
            <mark
              // biome-ignore lint/suspicious/noArrayIndexKey: static content
              key={i}
              className="rounded-sm bg-yellow-200 px-1 text-[#1c1a17] dark:bg-yellow-300"
            >
              {part}
            </mark>
          );
        }
        const link = part.match(LINK);
        if (link) {
          const [, label, href] = link;
          return href.startsWith("/") ? (
            // biome-ignore lint/suspicious/noArrayIndexKey: static content
            <Link key={i} href={href} className={linkClass}>
              {label}
            </Link>
          ) : (
            <a
              // biome-ignore lint/suspicious/noArrayIndexKey: static content
              key={i}
              href={href}
              {...(href.startsWith("http") && {
                target: "_blank",
                rel: "noopener noreferrer",
              })}
              className={linkClass}
            >
              {label}
            </a>
          );
        }
        return part;
      })}
    </>
  );
}

function renderBlock(block: LegalBlock, i: number): ReactNode {
  switch (block.type) {
    case "h2":
      return (
        <h2
          key={i}
          className="mt-12 font-serif text-2xl font-medium tracking-tight"
        >
          {block.text}
        </h2>
      );
    case "p":
      return (
        <p key={i} className="mt-4">
          <Inline text={block.text} />
        </p>
      );
    case "ul":
      return (
        <ul key={i} className="mt-4 list-disc space-y-2 pl-5 marker:text-ink-3">
          {block.items.map((item) => (
            <li key={item}>
              <Inline text={item} />
            </li>
          ))}
        </ul>
      );
    case "table":
      return (
        <div
          key={i}
          className="mt-5 overflow-x-auto rounded-lg border focus-visible:outline-2 focus-visible:outline-ring"
          // biome-ignore lint/a11y/noNoninteractiveTabindex: scrollable region on small screens must be keyboard-focusable
          tabIndex={0}
        >
          <table className="w-full min-w-135 border-collapse text-left text-sm leading-relaxed">
            <thead className="bg-muted">
              <tr>
                {block.head.map((h) => (
                  <th
                    key={h}
                    scope="col"
                    className="px-3.5 py-2.5 align-bottom font-medium"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]} className="border-t align-top">
                  {row.map((cell, c) =>
                    c === 0 ? (
                      <th
                        key={cell}
                        scope="row"
                        className="px-3.5 py-3 font-medium"
                      >
                        {cell}
                      </th>
                    ) : (
                      <td key={cell} className="px-3.5 py-3 text-ink-2">
                        <Inline text={cell} />
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

/**
 * Public, server-rendered legal page (privacy policy, terms of use).
 * `content` is Markdown; see `parseLegalMarkdown` for what it supports.
 */
export function LegalDocument({
  title,
  lastUpdate,
  content,
}: {
  title: string;
  lastUpdate: string;
  content: string;
}) {
  const blocks = parseLegalMarkdown(content);
  return (
    <main className="mx-auto w-full max-w-180 flex-1 px-5 pt-8 pb-20 text-base leading-7 sm:pt-12">
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-sm text-sm text-ink-2 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Voltar ao MATIAS
      </Link>

      <h1 className="mt-10 font-serif text-4xl font-medium tracking-tight sm:text-5xl sm:leading-[1.1]">
        {title}
      </h1>
      <p className="mt-4 text-sm text-ink-2">
        Última atualização: <Inline text={lastUpdate} />
      </p>

      {blocks.map((item, i) => renderBlock(item, i))}
    </main>
  );
}
