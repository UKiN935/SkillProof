import express from 'express';
import cors from 'cors';
import { config } from './config/env.js';
import { securityHeaders, rateLimiter } from './middleware/securityMiddleware.js';
import { notFoundHandler, errorHandler } from './middleware/errorMiddleware.js';

// Route imports
import authRoutes from './routes/authRoutes.js';
import projectRoutes from './routes/projectRoutes.js';
import reviewRoutes from './routes/reviewRoutes.js';
import assessmentRoutes from './routes/assessmentRoutes.js';
import reportRoutes from './routes/reportRoutes.js';
import candidateRoutes from './routes/candidateRoutes.js';
import notificationRoutes from './routes/notificationRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import statsRoutes from './routes/statsRoutes.js';

export function createApp() {
  const app = express();

  // ST1 Syllabus Concept: CORS configuration and security headers
  app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'x-session-token']
  }));

  app.use(securityHeaders);
  app.use(rateLimiter({ windowMs: 60000, max: 300 }));

  // ST1 Syllabus Concept: Express body parsing middleware
  app.use(express.json({ limit: '2mb' }));
  app.use(express.urlencoded({ extended: true }));

  // Request logger middleware
  app.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
      const duration = Date.now() - start;
      if (config.nodeEnv !== 'test') {
        console.log(`[HTTP] ${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`);
      }
    });
    next();
  });

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.status(200).json({
      status: 'UP',
      service: 'SkillProof Evidence OS Backend',
      version: '1.0.0',
      timestamp: new Date().toISOString()
    });
  });

  // Mount API modules
  const api = config.apiPrefix;
  app.use(`${api}/auth`, authRoutes);
  app.use(`${api}/projects`, projectRoutes);
  app.use(`${api}/reviews`, reviewRoutes);
  app.use(`${api}/assessments`, assessmentRoutes);
  app.use(`${api}/reports`, reportRoutes);
  app.use(`${api}/candidates`, candidateRoutes);
  app.use(`${api}/notifications`, notificationRoutes);
  app.use(`${api}/admin`, adminRoutes);
  app.use(`${api}/stats`, statsRoutes);

  // Error handling middleware
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

export default createApp();
