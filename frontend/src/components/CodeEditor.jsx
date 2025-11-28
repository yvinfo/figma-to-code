import Editor from '@monaco-editor/react';
import { useEditorStore } from '../store/useEditorStore.js';

function resolveLanguage(path = '') {
  if (path.endsWith('.jsx') || path.endsWith('.js')) return 'javascript';
  if (path.endsWith('.css')) return 'css';
  if (path.endsWith('.html')) return 'html';
  if (path.endsWith('.json')) return 'json';
  return 'plaintext';
}

export default function CodeEditor() {
  const activeFile = useEditorStore((state) => state.activeFile);
  const activePath = useEditorStore((state) => state.activePath);
  const updateFileContent = useEditorStore((state) => state.updateFileContent);

  if (!activeFile) {
    return (
      <div className="flex h-full items-center justify-center text-slate-400">
        Generate a project to edit files.
      </div>
    );
  }

  return (
    <Editor
      height="100%"
      language={resolveLanguage(activePath)}
      theme="vs-dark"
      value={activeFile.content}
      onChange={(value) => updateFileContent(activePath, value ?? '')}
      options={{
        minimap: { enabled: false },
        fontSize: 14,
        scrollBeyondLastLine: false,
      }}
    />
  );
}

