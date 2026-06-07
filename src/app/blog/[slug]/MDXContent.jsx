"use client";

/**
 * Parses inline Markdown syntax into React elements.
 * Supports: **bold**, *italic*, `code`, [text](url)
 */
function parseInline(text) {
  // Regex to match **bold**, *italic*, `code`, [text](url)
  const parts = [];
  const regex = /(\*\*(.+?)\*\*|\*(.+?)\*|`(.+?)`|\[(.+?)\]\((.+?)\))/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(text)) !== null) {
    // Push plain text before this match
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    if (match[2] !== undefined) {
      // **bold**
      parts.push(
        <strong key={match.index} className="font-bold text-brand-black">
          {match[2]}
        </strong>
      );
    } else if (match[3] !== undefined) {
      // *italic*
      parts.push(
        <em key={match.index} className="italic">
          {match[3]}
        </em>
      );
    } else if (match[4] !== undefined) {
      // `code`
      parts.push(
        <code
          key={match.index}
          className="px-1.5 py-0.5 rounded bg-brand-gray dark:bg-brand-gray/60 text-primary font-mono text-[0.85em] border border-brand-border"
        >
          {match[4]}
        </code>
      );
    } else if (match[5] !== undefined && match[6] !== undefined) {
      // [text](url)
      parts.push(
        <a
          key={match.index}
          href={match[6]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary underline underline-offset-2 hover:text-primary-hover transition-colors"
        >
          {match[5]}
        </a>
      );
    }

    lastIndex = regex.lastIndex;
  }

  // Push remaining plain text
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts.length > 0 ? parts : text;
}

export default function MDXContent({ content }) {
  if (!content) return null;

  // Split content into blocks by double newlines
  const rawBlocks = content.trim().split(/\n\s*\n/);

  return (
    <div className="space-y-6 font-sans">
      {rawBlocks.map((block, idx) => {
        const text = block.trim();
        const blockKey = `${text.slice(0, 20)}-${idx}`;

        // Heading 1
        if (text.startsWith("# ")) {
          return (
            <h1
              key={blockKey}
              className="text-3xl font-bold text-brand-black mt-10 mb-4"
            >
              {parseInline(text.replace(/^# /, ""))}
            </h1>
          );
        }

        // Heading 2
        if (text.startsWith("## ")) {
          return (
            <h2
              key={blockKey}
              className="text-2xl font-bold text-brand-black mt-8 mb-4"
            >
              {parseInline(text.replace(/^## /, ""))}
            </h2>
          );
        }

        // Heading 3
        if (text.startsWith("### ")) {
          return (
            <h3
              key={blockKey}
              className="text-xl font-bold text-brand-black mt-6 mb-3"
            >
              {parseInline(text.replace(/^### /, ""))}
            </h3>
          );
        }

        // Blockquotes
        if (text.startsWith("> ")) {
          return (
            <blockquote
              key={blockKey}
              className="border-l-4 border-primary/40 pl-4 py-1 italic text-sm text-foreground/70 font-sans my-4 bg-primary/5 rounded-r-lg"
            >
              {parseInline(text.replace(/^> /, ""))}
            </blockquote>
          );
        }

        // Code blocks
        if (text.startsWith("```")) {
          const lines = text.split("\n");
          const code = lines.slice(1, -1).join("\n");
          const lang = lines[0].replace("```", "") || "code";
          return (
            <pre
              key={blockKey}
              className="bg-brand-gray dark:bg-brand-gray/60 p-4 rounded-lg border border-brand-border text-xs overflow-x-auto font-mono text-brand-black dark:text-foreground my-4"
            >
              <code className={`language-${lang}`}>{code}</code>
            </pre>
          );
        }

        // Bullet lists
        if (text.startsWith("- ") || text.startsWith("* ")) {
          const items = text
            .split("\n")
            .filter((line) => line.match(/^[-*]\s+/))
            .map((item) => item.replace(/^[-*]\s+/, ""));
          return (
            <ul
              key={blockKey}
              className="list-disc pl-6 space-y-2 text-sm text-gray-600 dark:text-gray-300 font-sans my-4"
            >
              {items.map((item, itemIdx) => (
                <li key={`${item.slice(0, 20)}-${itemIdx}`}>
                  {parseInline(item)}
                </li>
              ))}
            </ul>
          );
        }

        // Numbered lists
        if (/^\d+\.\s+/.test(text)) {
          const items = text
            .split("\n")
            .filter((line) => /^\d+\.\s+/.test(line))
            .map((item) => item.replace(/^\d+\.\s+/, ""));
          return (
            <ol
              key={blockKey}
              className="list-decimal pl-6 space-y-2 text-sm text-gray-600 dark:text-gray-300 font-sans my-4"
            >
              {items.map((item, itemIdx) => (
                <li key={`${item.slice(0, 20)}-${itemIdx}`}>
                  {parseInline(item)}
                </li>
              ))}
            </ol>
          );
        }

        // Horizontal rule
        if (text === "---" || text === "***") {
          return (
            <hr
              key={blockKey}
              className="border-brand-border my-6"
            />
          );
        }

        // Paragraphs (default)
        return (
          <p
            key={blockKey}
            className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed font-sans"
          >
            {parseInline(text)}
          </p>
        );
      })}
    </div>
  );
}
