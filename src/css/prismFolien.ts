import type { PrismTheme } from "prism-react-renderer";

// Token-Farben wie in den Folien (web-technologien-presentation, folien.css .code-farben),
// Code ist dort in beiden Themes dunkel.
export const prismFolien: PrismTheme = {
  plain: {
    color: "#d4d4d4",
    backgroundColor: "var(--wt-code-hintergrund)",
  },
  styles: [
    { types: ["comment", "prolog", "doctype", "cdata"], style: { color: "#6a9955", fontStyle: "italic" } },
    { types: ["punctuation", "operator"], style: { color: "#d4d4d4" } },
    { types: ["tag", "boolean", "important"], style: { color: "#569cd6" } },
    { types: ["constant"], style: { color: "#4fc1ff" } },
    { types: ["number", "status-code"], style: { color: "#b5cea8" } },
    { types: ["attr-name", "property", "variable", "parameter", "header-name"], style: { color: "#9cdcfe" } },
    {
      types: ["string", "attr-value", "char", "url", "request-target", "reason-phrase"],
      style: { color: "#ce9178" },
    },
    { types: ["regex"], style: { color: "#d16969" } },
    { types: ["keyword", "method"], style: { color: "#c586c0" } },
    { types: ["function"], style: { color: "#dcdcaa" } },
    { types: ["class-name", "builtin"], style: { color: "#4ec9b0" } },
    { types: ["selector"], style: { color: "#d7ba7d" } },
    { types: ["http-version"], style: { color: "#808080" } },
  ],
};
