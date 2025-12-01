import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { env } from './config/env.js';
import userRoutes from './routes/userRoutes.js';
import taskRoutes from './routes/taskRoutes.js';
import { notFound } from './middlewares/notFound.js';
import { errorHandler } from './middlewares/errorHandler.js';

const app = express();

app.use(express.json());
app.use(morgan('dev'));
app.use(cors({ origin: env.corsOrigin }));

app.get('/health', (_req, res) => res.json({ ok: true }));

app.use('/users', userRoutes);
app.use('/tasks', taskRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;