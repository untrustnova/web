"use client";

export default function MDXContent({ content }) {
  if (!content) return null;

  // Split content into blocks by double newlines
  const rawBlocks = content.trim().split(/\n\s*\n/);

  return (
    <div className="space-y-6 font-sans">
      {rawBlocks.map((block, idx) => {
        const text = block.trim();
        const blockKey = `${text.slice(0, 20)}-${idx}`;

        // Heading 2
        if (text.startsWith("## ")) {
          return (
            <h2
              key={blockKey}
              className="text-2xl font-bold text-brand-black mt-8 mb-4"
            >
              {text.replace("## ", "")}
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
              {text.replace("### ", "")}
            </h3>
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
              className="bg-brand-gray p-4 rounded-lg border border-brand-border text-xs overflow-x-auto font-mono text-brand-black my-4"
            >
              <code className={`language-${lang}`}>{code}</code>
            </pre>
          );
        }

        // Bullet lists
        if (text.startsWith("- ") || text.startsWith("* ")) {
          const items = text
            .split("\n")
            .map((item) => item.replace(/^[-*]\s+/, ""));
          return (
            <ul
              key={blockKey}
              className="list-disc pl-6 space-y-2 text-sm text-gray-500 font-sans my-4"
            >
              {items.map((item, itemIdx) => (
                <li key={`${item.slice(0, 20)}-${itemIdx}`}>{item}</li>
              ))}
            </ul>
          );
        }

        // Numbered lists
        if (/^\d+\.\s+/.test(text)) {
          const items = text
            .split("\n")
            .map((item) => item.replace(/^\d+\.\s+/, ""));
          return (
            <ol
              key={blockKey}
              className="list-decimal pl-6 space-y-2 text-sm text-gray-500 font-sans my-4"
            >
              {items.map((item, itemIdx) => (
                <li key={`${item.slice(0, 20)}-${itemIdx}`}>{item}</li>
              ))}
            </ol>
          );
        }

        // Paragraphs
        return (
          <p
            key={blockKey}
            className="text-sm sm:text-base text-gray-600 leading-relaxed font-sans"
          >
            {text}
          </p>
        );
      })}
    </div>
  );
}
