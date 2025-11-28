import { Router } from 'express';
import { fetchFigmaFile } from '../figma/fetchFigma.js';
import { parseFigmaTree } from '../figma/parseFigma.js';

const router = Router();

router.post('/file', async (req, res, next) => {
  const { token, fileId } = req.body;

  try {
    const file = await fetchFigmaFile(token, fileId);
    const tree = parseFigmaTree(file);
    res.json({ document: file.document, tree });
  } catch (error) {
    next(error);
  }
});

export default router;

