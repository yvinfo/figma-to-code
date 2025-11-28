import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STORAGE_ROOT = path.resolve(__dirname, '../../tmp/projects');

async function ensureDir(dirPath) {
  await fs.mkdir(dirPath, { recursive: true });
}

export async function buildProjectStructure(projectId, files = []) {
  if (!projectId) throw new Error('projectId is required');

  const projectRoot = path.join(STORAGE_ROOT, projectId);
  await ensureDir(projectRoot);

  for (const file of files) {
    const fullPath = path.join(projectRoot, file.path);
    await ensureDir(path.dirname(fullPath));
    await fs.writeFile(fullPath, file.content ?? '', 'utf-8');
  }

  return projectRoot;
}

