import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { createServer } from 'http';
import { Server } from 'socket.io';
import swaggerUi from 'swagger-ui-express';
import jwt from 'jsonwebtoken';
import authRoutes from './routes/auth.routes';
import userRoutes from './routes/users.routes';
import studentRoutes from './routes/students.routes';
import alertRoutes from './routes/alerts.routes';
import noteRoutes from './routes/notes.routes';
import institutionRoutes from './routes/institutions.routes';
import aiRoutes from './routes/ai.routes';
import { apiRateLimiter } from './middleware/rateLimiter';
import { errorHandler } from './middleware/errorHandler';
import { registerSocket } from './services/realtime';
import { swaggerSpec } from './lib/swagger';

const app = express();

const allowedOrigins = (process.env.CORS_ORIGIN ?? 'http://localhost:3000').split(',');

app.use(helmet());
app.use(cors({ origin: allowedOrigins, credentials: true }));
app.use(express.json({ limit: '5mb' }));
app.use(apiRateLimiter);
app.use(morgan('dev'));

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/students', studentRoutes);
app.use('/api/v1/alerts', alertRoutes);
app.use('/api/v1/notes', noteRoutes);
app.use('/api/v1/institutions', institutionRoutes);
app.use('/api/v1/ai', aiRoutes);
app.use('/api/v1/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.use(errorHandler);

const server = createServer(app);

const io = new Server(server, {
  cors: {
    origin: allowedOrigins,
    methods: ['GET', 'POST', 'PATCH', 'DELETE']
  }
});

const realtime = io.of('/realtime');

realtime.use((socket, next) => {
  try {
    const token = socket.handshake.auth?.token as string | undefined;
    if (!token) {
      return next(new Error('Missing token'));
    }
    const secret = process.env.JWT_ACCESS_SECRET;
    if (!secret) {
      return next(new Error('JWT secret not configured'));
    }
    jwt.verify(token, secret);
    return next();
  } catch (error) {
    return next(new Error('Unauthorized'));
  }
});

realtime.on('connection', socket => {
  socket.join('alerts');
});

registerSocket(realtime);

const PORT = Number(process.env.PORT ?? 4000);

server.listen(PORT, () => {
  console.log(`EduBloom API listening on port ${PORT}`);
});

export type { Server };
export default app;
