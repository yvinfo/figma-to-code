import { useEditorStore } from '../store/useEditorStore.js';

export default function FileTree() {
  const files = useEditorStore((state) => state.files);
  const activePath = useEditorStore((state) => state.activePath);
  const setActivePath = useEditorStore((state) => state.setActivePath);

  if (!files.length) {
    return (
      <div className="text-slate-400 text-sm">
        No files yet. Generate a project to see the tree.
      </div>
    );
  }

  return (
    <ul className="space-y-1 text-sm">
      {files.map((file) => (
        <li key={file.path}>
          <button
            className={`w-full text-left px-3 py-1 rounded-md transition ${
              activePath === file.path
                ? 'bg-slate-700 text-white'
                : 'text-slate-200 hover:bg-slate-800'
            }`}
            onClick={() => setActivePath(file.path)}
          >
            {file.path}
          </button>
        </li>
      ))}
    </ul>
  );
}

