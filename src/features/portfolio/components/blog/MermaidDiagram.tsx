"use client";

import { type CSSProperties, useEffect, useId, useRef, useState } from "react";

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

const PHONE_QUERY = "(max-width: 47.99rem)";

/** Text stays above about 12px when a diagram is shrunk by this much. */
const COMFORTABLE_SCALE = 0.8;

/** Layouts from roomy to tight. A phone uses the first one that fits. */
const ROOMY = {
  // Line breaks in a label come from the post, not from wrapping.
  markdownAutoWrap: false,
  flowchart: { padding: 14, wrappingWidth: 320 },
  sequence: {},
};
const COMPACT_SEQUENCE = {
  wrap: true,
  actorMargin: 12,
  width: 106,
  height: 44,
  diagramMarginX: 4,
};
const PHONE_LAYOUTS = [
  ROOMY,
  ...[110, 80].map((wrappingWidth) => ({
    markdownAutoWrap: true,
    flowchart: {
      padding: 8,
      wrappingWidth,
      minNodeWidth: 0,
      nodeSpacing: 12,
      rankSpacing: 32,
    },
    sequence: COMPACT_SEQUENCE,
  })),
];

function naturalWidth(svg: string): number {
  return Number(/viewBox="\S+ \S+ (\S+) /.exec(svg)?.[1] ?? 0);
}

/**
 * Renders a ```mermaid block from a post. The source stays visible until
 * the diagram is drawn, and again if drawing fails.
 */
export default function MermaidDiagram({ chart }: Readonly<{ chart: string }>) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const figure = useRef<HTMLElement>(null);
  const [svg, setSvg] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const [dark, setDark] = useState<boolean | null>(null);
  const [phone, setPhone] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(PHONE_QUERY);
    const read = () => setPhone(query.matches);
    read();
    query.addEventListener("change", read);
    return () => query.removeEventListener("change", read);
  }, []);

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
        const fontFamily = getComputedStyle(document.body).fontFamily;
        const available = figure.current?.clientWidth ?? 0;
        let result = "";
        for (const layout of phone ? PHONE_LAYOUTS : [ROOMY]) {
          mermaid.initialize({
            startOnLoad: false,
            securityLevel: "strict",
            theme: "base",
            themeVariables: themeVariables(dark, fontFamily),
            ...layout,
            flowchart: {
              useMaxWidth: false,
              htmlLabels: true,
              ...layout.flowchart,
            },
          });
          const drawn = await mermaid.render(
            `mermaid-${id}-${dark ? "d" : "l"}`,
            chart,
          );
          if (cancelled) return;
          result = drawn.svg;
          if (naturalWidth(result) * COMFORTABLE_SCALE <= available) break;
        }
        if (!cancelled) {
          setSvg(result);
          setFailed(false);
        }
      } catch {
        if (!cancelled) setFailed(true);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [chart, dark, id, phone]);

  if (!svg || failed) {
    return (
      <figure ref={figure} className="mermaid-diagram">
        <pre className="mermaid-source">{chart}</pre>
        {failed ? (
          <figcaption>This diagram could not be drawn, so its source is shown.</figcaption>
        ) : null}
      </figure>
    );
  }

  return (
    <figure
      ref={figure}
      className="mermaid-diagram"
      // Wide diagrams scroll instead of shrinking past readable.
      tabIndex={0}
      style={{ "--diagram-width": `${naturalWidth(svg)}px` } as CSSProperties}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
