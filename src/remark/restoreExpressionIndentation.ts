import type {Node, Parent} from 'unist';
import type {VFile} from 'vfile';

// micromark-factory-mdx-expression strips up to two leading spaces from every
// continuation line of an MDX expression, which also removes the first
// indentation level of template literals like <LiveJavascript initialCode={`…`} />.
// The estree positions still point into the original source, so the template
// text is restored from there.
// Inside lists, block quotes and footnotes the source lines also carry the
// container prefix, so those subtrees are left as parsed.
const containerTypes: Record<string, true> = {
  list: true,
  listItem: true,
  blockquote: true,
  footnoteDefinition: true,
};

type EstreeNode = {type: string; [key: string]: unknown};

type TemplateElement = EstreeNode & {
  start: number;
  end: number;
  value: {raw: string; cooked: string | null};
};

type MdxJsxAttribute = {
  data?: {estree?: EstreeNode};
  value?: string | null | {data?: {estree?: EstreeNode}};
};

type MdxNode = Node & {
  data?: {estree?: EstreeNode};
  attributes?: MdxJsxAttribute[];
};

const jsxElementTypes: Record<string, true> = {
  mdxJsxFlowElement: true,
  mdxJsxTextElement: true,
};

export default function restoreExpressionIndentation() {
  return (tree: Node, file: VFile) => {
    const source = String(file.value);
    restoreInMdast(tree, source);
  };
}

function restoreInMdast(node: Node, source: string): void {
  if (containerTypes[node.type]) {
    return;
  }

  for (const estree of expressionTrees(node as MdxNode)) {
    restoreInEstree(estree, source);
  }

  for (const child of (node as Parent).children ?? []) {
    restoreInMdast(child, source);
  }
}

function expressionTrees(node: MdxNode): EstreeNode[] {
  const trees: EstreeNode[] = [];
  if (node.data?.estree) {
    trees.push(node.data.estree);
  }
  if (!jsxElementTypes[node.type]) {
    return trees;
  }
  for (const attribute of node.attributes ?? []) {
    const valueEstree = typeof attribute.value === 'object' ? attribute.value?.data?.estree : undefined;
    const estree = attribute.data?.estree ?? valueEstree;
    if (estree) {
      trees.push(estree);
    }
  }

  return trees;
}

function restoreInEstree(node: unknown, source: string): void {
  if (Array.isArray(node)) {
    node.forEach((child) => restoreInEstree(child, source));

    return;
  }
  if (!node || typeof node !== 'object') {
    return;
  }

  const estreeNode = node as EstreeNode;
  if (isTemplateElement(estreeNode)) {
    restoreTemplateElement(estreeNode, source);

    return;
  }
  for (const [key, child] of Object.entries(estreeNode)) {
    if (key !== 'loc' && key !== 'range') {
      restoreInEstree(child, source);
    }
  }
}

function isTemplateElement(node: EstreeNode): node is TemplateElement {
  return node.type === 'TemplateElement' && typeof node.start === 'number' && typeof node.end === 'number';
}

function restoreTemplateElement(element: TemplateElement, source: string): void {
  const original = source.slice(element.start, element.end);
  if (original === element.value.raw || !differsOnlyInLeadingWhitespace(original, element.value.raw)) {
    return;
  }

  element.value.raw = original;
  element.value.cooked = cookTemplate(original);
}

function differsOnlyInLeadingWhitespace(original: string, stripped: string): boolean {
  const originalLines = original.split('\n');
  const strippedLines = stripped.split('\n');
  if (originalLines.length !== strippedLines.length) {
    return false;
  }

  return originalLines.every((line, index) => {
    const strippedLine = strippedLines[index];

    return line.endsWith(strippedLine) && /^[ \t]*$/.test(line.slice(0, line.length - strippedLine.length));
  });
}

// A single TemplateElement contains neither an unescaped backtick nor `${`,
// so wrapping it in backticks yields a plain template literal without code.
function cookTemplate(raw: string): string | null {
  try {
    return new Function(`return \`${raw}\`;`)() as string;
  } catch {
    return null;
  }
}
