import type { MDXComponents } from "mdx/types";
import { type ComponentProps, isValidElement, type ReactNode } from "react";

import MermaidDiagram from "@/src/features/portfolio/components/blog/MermaidDiagram";
import { slugify } from "@/src/shared/lib/mdx/headings";

const languageNames: Record<string, string> = {
  bash: "Terminal",
  javascript: "JavaScript",
  js: "JavaScript",
  json: "JSON",
  markdown: "Markdown",
  text: "Plain text",
  ts: "TypeScript",
  tsx: "TSX",
  typescript: "TypeScript",
};

function Pre(props: ComponentProps<"pre">) {
  const language = props.className?.match(/language-(\w+)/)?.[1];

  if (language === "mermaid") {
    return <MermaidDiagram chart={textOf(props.children).trim()} />;
  }

  return (
    <div className="code-block group relative">
      <div className="code-block-bar">
        <span>{language ? (languageNames[language] ?? language) : null}</span>
        <button
          type="button"
          className="code-copy-btn"
          data-copy-code
        >
          <span className="state-default">
            Copy<span className="sr-only"> code</span>
          </span>
          <span className="state-copied">Copied</span>
        </button>
      </div>
      <pre tabIndex={0} {...props} />
    </div>
  );
}

function Table(props: ComponentProps<"table">) {
  return (
    <div className="mdx-table-wrapper">
      <table {...props} />
    </div>
  );
}

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node))
    return textOf(node.props.children);
  return "";
}

function H2(props: ComponentProps<"h2">) {
  return <h2 id={slugify(textOf(props.children))} {...props} />;
}

export const mdxComponents: MDXComponents = {
  pre: Pre,
  h2: H2,
  table: Table,
};

export function getMDXComponents(): MDXComponents {
  return mdxComponents;
}
