import fs from 'fs';
import path from 'path';
import archiver from 'archiver';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STORAGE_ROOT = path.resolve(__dirname, '../../tmp/projects');

export async function zipProject(projectId) {
  return new Promise((resolve, reject) => {
    const projectPath = path.join(STORAGE_ROOT, projectId);
    const zipPath = path.join(STORAGE_ROOT, `${projectId}.zip`);

    const output = fs.createWriteStream(zipPath);
    const archive = archiver('zip', { zlib: { level: 9 } });

    output.on('close', () => resolve(zipPath));
    archive.on('error', (err) => reject(err));

    archive.pipe(output);
    archive.directory(projectPath, false);
    archive.finalize();
  });
}

