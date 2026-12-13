"use client";

import { useEffect, useId, useState } from "react";

const INK = "#25103d";
const PAPER = "#ffffff";
const LIME = "#dde64a";
const NIGHT = "#321b50";
const MIST = "#f4effa";

function themeVariables(dark: boolean, fontFamily: string) {
  return {
    fontFamily,
    fontSize: "15px",
    background: dark ? "#170a28" : PAPER,
    primaryColor: dark ? NIGHT : LIME,
    primaryTextColor: dark ? MIST : INK,
    primaryBorderColor: dark ? LIME : INK,
    secondaryColor: dark ? NIGHT : "#f1ecf6",
    tertiaryColor: dark ? NIGHT : "#f1ecf6",
    lineColor: dark ? "#d3c8e2" : INK,
    textColor: dark ? MIST : INK,
    edgeLabelBackground: dark ? "#170a28" : PAPER,
    clusterBkg: dark ? NIGHT : "#f1ecf6",
    clusterBorder: dark ? LIME : INK,
  };
}

/**
 * Renders a ```mermaid block from a post. The source stays visible until
 * the diagram is drawn, and again if drawing fails.
 */
export default function MermaidDiagram({ chart }: Readonly<{ chart: string }>) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [svg, setSvg] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const [dark, setDark] = useState<boolean | null>(null);

  // Follow the theme toggle, which sets a class on <html>.
  useEffect(() => {
    const root = document.documentElement;
    const read = () => setDark(root.classList.contains("dark"));
    read();
    const observer = new MutationObserver(read);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (dark === null) return;
    let cancelled = false;

    (async () => {
      try {
        const { default: mermaid } = await import("mermaid");
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: "base",
          themeVariables: themeVariables(
            dark,
            getComputedStyle(document.body).fontFamily,
          ),
          // Line breaks in a label come from the post, not from wrapping.
          markdownAutoWrap: false,
          flowchart: {
            useMaxWidth: false,
            htmlLabels: true,
            padding: 14,
            wrappingWidth: 320,
          },
        });
        const result = await mermaid.render(`mermaid-${id}-${dark ? "d" : "l"}`, chart);
        if (!cancelled) {
          setSvg(result.svg);
          setFailed(false);
        }
      } catch {
        if (!cancelled) setFailed(true);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [chart, dark, id]);

  if (!svg || failed) {
    return (
      <figure className="mermaid-diagram">
        <pre className="mermaid-source">{chart}</pre>
        {failed ? (
          <figcaption>This diagram could not be drawn, so its source is shown.</figcaption>
        ) : null}
      </figure>
    );
  }

  return (
    <figure
      className="mermaid-diagram"
      // Wide diagrams scroll instead of shrinking past readable.
      tabIndex={0}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
