import { Router } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { zipProject } from '../fileSystem/zipProject.js';

const router = Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STORAGE_ROOT = path.resolve(__dirname, '../../tmp/projects');

router.get('/:projectId', async (req, res, next) => {
  try {
    const { projectId } = req.params;
    const projectPath = path.join(STORAGE_ROOT, projectId);

    if (!fs.existsSync(projectPath)) {
      const err = new Error('Project not found');
      err.status = 404;
      throw err;
    }

    const zipPath = await zipProject(projectId);
    res.download(zipPath, `${projectId}.zip`);
  } catch (error) {
    next(error);
  }
});

export default router;

