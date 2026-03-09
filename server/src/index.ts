import express from 'express';
import path from 'path';
import cors from 'cors';
import helmet from 'helmet';
import { config } from './config/env';
import healthRouter from './routes/health';
import contactRouter from './routes/contact';
import quoteRouter from './routes/quote';
import { errorHandler, notFound } from './middleware/errorHandler';

const app = express();

// ── Security ────────────────────────────────────────────────────────────────
app.use(
  helmet({
    contentSecurityPolicy: false, // Client serves its own assets
  }),
);

// ── CORS ─────────────────────────────────────────────────────────────────────
app.use(
  cors({
    origin: config.corsOrigins,
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type'],
  }),
);

// ── Body parsing ─────────────────────────────────────────────────────────────
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: false, limit: '100kb' }));

// ── API routes ────────────────────────────────────────────────────────────────
app.use('/api/health', healthRouter);
app.use('/api/contact', contactRouter);
app.use('/api/quote', quoteRouter);

// ── Serve React SPA in production ─────────────────────────────────────────────
if (config.isProd) {
  const clientDist = path.join(__dirname, '../../client/dist');
  app.use(express.static(clientDist));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

// ── Error handling ────────────────────────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

// ── Start ─────────────────────────────────────────────────────────────────────
app.listen(config.port, () => {
  console.log(`✅  Mr Home Repair API running on http://localhost:${config.port}`);
  console.log(`    ENV: ${config.nodeEnv}`);
});

export default app;
