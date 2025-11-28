const DEFAULT_STYLES = {
  TEXT: {
    fontSize: (node) => node.style?.fontSize ?? 16,
    fontWeight: (node) => node.style?.fontWeight ?? 400,
    color: (node) => {
      const fill = node.fills?.[0];
      if (!fill || fill.type !== 'SOLID') return '#111827';
      const { r, g, b } = fill.color;
      return `rgba(${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)}, ${fill.opacity ?? 1})`;
    },
  },
  RECTANGLE: {
    backgroundColor: (node) => {
      const fill = node.fills?.[0];
      if (!fill || fill.type !== 'SOLID') return '#F3F4F6';
      const { r, g, b } = fill.color;
      return `rgba(${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)}, ${fill.opacity ?? 1})`;
    },
    borderRadius: (node) => node.cornerRadius ?? 0,
  },
};

function extractAutoLayout(node) {
  if (!node.layoutMode) return null;
  return {
    layoutMode: node.layoutMode,
    primaryAxisSizingMode: node.primaryAxisSizingMode,
    counterAxisSizingMode: node.counterAxisSizingMode,
    itemSpacing: node.itemSpacing,
    paddingTop: node.paddingTop,
    paddingBottom: node.paddingBottom,
    paddingLeft: node.paddingLeft,
    paddingRight: node.paddingRight,
  };
}

function convertNode(node) {
  const base = {
    id: node.id,
    name: node.name,
    type: node.type,
    layout: extractAutoLayout(node),
    children: [],
  };

  if (node.type === 'TEXT') {
    base.content = node.characters;
    base.styles = {
      fontSize: DEFAULT_STYLES.TEXT.fontSize(node),
      fontWeight: DEFAULT_STYLES.TEXT.fontWeight(node),
      color: DEFAULT_STYLES.TEXT.color(node),
    };
  }

  if (node.type === 'RECTANGLE' || node.type === 'FRAME') {
    base.styles = {
      backgroundColor: DEFAULT_STYLES.RECTANGLE.backgroundColor(node),
      borderRadius: DEFAULT_STYLES.RECTANGLE.borderRadius(node),
    };
  }

  if (Array.isArray(node.children)) {
    base.children = node.children.map(convertNode);
  }

  return base;
}

export function parseFigmaTree(fileData) {
  if (!fileData?.document) {
    throw new Error('Invalid Figma response shape');
  }

  const root = fileData.document.children?.[0];
  if (!root) {
    throw new Error('No artboards found in Figma file');
  }

  return convertNode(root);
}

