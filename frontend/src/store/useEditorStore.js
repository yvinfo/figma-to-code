import { create } from 'zustand';
import axios from 'axios';

const initialPreview = {
  message: 'Import a Figma file to see the preview.',
};

export const useEditorStore = create((set, get) => ({
  figmaToken: '',
  fileId: '',
  tree: null,
  files: [],
  projectId: null,
  activePath: null,
  preview: initialPreview,
  status: '',
  isLoading: false,

  setCredential(field, value) {
    set({ [field]: value });
  },

  setActivePath(path) {
    const file = get().files.find((f) => f.path === path);
    set({ activePath: path, activeFile: file });
  },

  updateFileContent(path, content) {
    set((state) => ({
      files: state.files.map((file) =>
        file.path === path ? { ...file, content } : file,
      ),
      activeFile:
        state.activePath === path
          ? { ...state.activeFile, content }
          : state.activeFile,
    }));
  },

  async fetchTree() {
    const { figmaToken, fileId } = get();
    if (!figmaToken || !fileId) {
      set({ status: 'Token and File ID are required.' });
      return;
    }

    try {
      set({ isLoading: true, status: 'Fetching Figma file...' });
      const { data } = await axios.post('/api/figma/file', {
        token: figmaToken,
        fileId,
      });
      set({
        tree: data.tree,
        preview: data.tree,
        status: 'Figma file loaded. Generate code next.',
      });
    } catch (error) {
      const message =
        error.response?.data?.message || error.message || 'Unable to fetch Figma file.';
      set({ status: message });
    } finally {
      set({ isLoading: false });
    }
  },

  async generateProject() {
    const { tree } = get();
    if (!tree) {
      set({ status: 'Load a Figma file first.' });
      return;
    }

    try {
      set({ isLoading: true, status: 'Generating code...' });
      const { data } = await axios.post('/api/generate', {
        tree,
        projectName: tree.name,
      });

      set({
        files: data.files,
        projectId: data.projectId,
        activePath: data.files[0]?.path ?? null,
        activeFile: data.files[0] ?? null,
        status: 'Project generated. You can edit or download it.',
      });
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        'Unable to generate project.';
      set({ status: message });
    } finally {
      set({ isLoading: false });
    }
  },

  downloadProject() {
    const { projectId } = get();
    if (!projectId) {
      set({ status: 'Generate a project first.' });
      return;
    }
    window.open(`/api/download/${projectId}`, '_blank');
  },
}));

