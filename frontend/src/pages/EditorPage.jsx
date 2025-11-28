import Sidebar from '../components/Sidebar.jsx';
import FileTree from '../components/FileTree.jsx';
import CodeEditor from '../components/CodeEditor.jsx';
import Preview from '../components/Preview.jsx';

export default function EditorPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-canvas via-slate to-canvas p-6 text-white">
      <header className="mx-auto max-w-6xl pb-6 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Figma to code</p>
        <h1 className="mt-2 text-4xl font-semibold">Design to production-ready code in minutes</h1>
        <p className="mt-3 text-base text-slate-300">
          Connect a Figma file, inspect the generated project, tweak the output, and download instantly.
        </p>
      </header>

      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-4">
        <Sidebar />

        <div className="lg:col-span-3 space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 shadow-2xl">
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-400">Preview</h2>
              <div className="h-[400px]">
                <Preview />
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 shadow-2xl">
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-400">File tree</h2>
              <FileTree />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 shadow-2xl">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-400">Code editor</h2>
            </div>
            <div className="h-[420px]">
              <CodeEditor />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

