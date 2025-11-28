import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import figmaRoutes from './routes/figmaRoutes.js';
import generateRoutes from './routes/generateRoutes.js';
import downloadRoutes from './routes/downloadRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

app.use('/api/figma', figmaRoutes);
app.use('/api/generate', generateRoutes);
app.use('/api/download', downloadRoutes);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use((err, _req, res, _next) => {
  console.error('[Server Error]', err);
  res.status(err.status || 500).json({
    message: err.message || 'Unexpected error',
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

