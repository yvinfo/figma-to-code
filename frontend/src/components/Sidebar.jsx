import { useEditorStore } from '../store/useEditorStore.js';

export default function Sidebar() {
  const figmaToken = useEditorStore((state) => state.figmaToken);
  const fileId = useEditorStore((state) => state.fileId);
  const status = useEditorStore((state) => state.status);
  const isLoading = useEditorStore((state) => state.isLoading);
  const setCredential = useEditorStore((state) => state.setCredential);
  const fetchTree = useEditorStore((state) => state.fetchTree);
  const generateProject = useEditorStore((state) => state.generateProject);
  const downloadProject = useEditorStore((state) => state.downloadProject);

  return (
    <aside className="flex h-full flex-col gap-6 rounded-2xl border border-slate-800 bg-slate-900/80 p-6 text-white shadow-lg">
      <div>
        <p className="text-sm font-medium uppercase tracking-wide text-slate-400">
          Figma credentials
        </p>
        <div className="mt-3 space-y-3">
          <input
            className="w-full rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-2 text-sm text-black placeholder-slate-500 focus:border-accent focus:outline-none"
            placeholder="Personal access token"
            value={figmaToken}
            onChange={(event) => setCredential('figmaToken', event.target.value)}
          />
          <input
            className="w-full rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-2 text-sm text-black placeholder-slate-500 focus:border-accent focus:outline-none"
            placeholder="File ID"
            value={fileId}
            onChange={(event) => setCredential('fileId', event.target.value)}
          />
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
          <button
            className="rounded-lg bg-accent/80 px-3 py-2 font-semibold text-slate-950 transition hover:bg-accent disabled:cursor-not-allowed disabled:bg-slate-600"
            onClick={fetchTree}
            disabled={isLoading}
          >
            Fetch
          </button>
          <button
            className="rounded-lg border border-accent/40 px-3 py-2 font-semibold text-accent transition hover:border-accent hover:text-white disabled:cursor-not-allowed disabled:text-slate-500"
            onClick={generateProject}
            disabled={isLoading}
          >
            Generate
          </button>
          <button
            className="col-span-2 rounded-lg border border-slate-600 px-3 py-2 font-semibold text-slate-200 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:text-slate-500"
            onClick={downloadProject}
            disabled={isLoading}
          >
            Download Zip
          </button>
        </div>
      </div>

      <div>
        <p className="text-sm font-medium uppercase tracking-wide text-slate-400">
          Status
        </p>
        <p className="mt-2 text-sm text-slate-300">{status || 'Idle'}</p>
      </div>
    </aside>
  );
}

