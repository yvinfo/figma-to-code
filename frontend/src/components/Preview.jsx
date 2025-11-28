import { useMemo } from 'react';
import { useEditorStore } from '../store/useEditorStore.js';

function NodeRenderer({ node }) {
  if (!node) return null;

  if (node.type === 'TEXT') {
    return (
      <p
        className="leading-relaxed"
        style={node.styles}
      >
        {node.content}
      </p>
    );
  }

  return (
    <div
      className="rounded-lg p-4"
      style={{
        backgroundColor: node.styles?.backgroundColor || 'transparent',
        borderRadius: node.styles?.borderRadius ?? 0,
      }}
    >
      {node.children?.map((child) => (
        <NodeRenderer key={child.id} node={child} />
      ))}
    </div>
  );
}

export default function Preview() {
  const tree = useEditorStore((state) => state.tree);

  const content = useMemo(() => {
    if (!tree) {
      return (
        <div className="text-slate-500 text-center">
          Load a Figma file to see the live preview.
        </div>
      );
    }

    return <NodeRenderer node={tree} />;
  }, [tree]);

  return (
    <div className="h-full overflow-auto rounded-2xl border border-slate-800 bg-slate-900/80 p-6 text-white shadow-xl">
      {content}
    </div>
  );
}

