import http from 'node:http';
import app from './app.js';
import { config } from './config/env.js';
import { logger } from './utils/logger.js';
import { usersStore } from './services/jsonStore.js';
import { runSeed } from './seeds/seed.js';

async function startServer() {
  try {
    const existingUsers = await usersStore.readAll();
    if (existingUsers.length === 0) {
      logger.info('Database empty on first boot. Running automated seed...');
      await runSeed();
    }

  
    const server = http.createServer(app);

    server.listen(config.port, () => {
      logger.info(`=======================================================`);
      logger.info(`SkillProof Backend Server running on port ${config.port}`);
      logger.info(`API Base URL: http://localhost:${config.port}${config.apiPrefix}`);
      logger.info(`Health check: http://localhost:${config.port}/api/health`);
      logger.info(`Environment:  ${config.nodeEnv}`);
      logger.info(`Persistence:  JSON files in ${config.dataDir}`);
      logger.info(`=======================================================`);
    });

    server.on('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        logger.error(`Port ${config.port} is already in use. Please terminate existing process.`);
      } else {
        logger.error('Server encountered an error:', err);
      }
      process.exit(1);
    });

    // Graceful shutdown handling
    const shutdown = (signal) => {
      logger.info(`Received ${signal}. Shutting down gracefully...`);
      server.close(() => {
        logger.info('HTTP server closed. Exiting process.');
        process.exit(0);
      });
    };

    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));

  } catch (err) {
    logger.error('Failed to start server:', err);
    process.exit(1);
  }
}

startServer();
