import { Router } from 'express';
import { v4 as uuid } from 'uuid';
import { generateReactApp } from '../figma/generateCode.js';
import { buildProjectStructure } from '../fileSystem/buildProject.js';

const router = Router();

router.post('/', async (req, res, next) => {
  const { tree, projectName } = req.body;

  try {
    const appDefinition = generateReactApp(tree, projectName);
    const projectId = uuid();
    await buildProjectStructure(projectId, appDefinition.files);

    res.json({
      projectId,
      projectName: appDefinition.projectName,
      files: appDefinition.files,
    });
  } catch (error) {
    next(error);
  }
});

export default router;

