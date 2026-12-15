import { logger } from '../utils/logger.js';
import { config } from '../config/env.js';

/**
 * ST1 Syllabus Concept: Centralized error handling & HTTP status codes
 */

export function notFoundHandler(req, res, next) {
  res.status(404).json({
    success: false,
    error: `API route not found: ${req.method} ${req.originalUrl}`
  });
}

export function errorHandler(err, req, res, next) {
  logger.error(`Unhandled error [${req.method} ${req.url}]:`, err.stack || err.message);

  const statusCode = err.statusCode || (res.statusCode !== 200 ? res.statusCode : 500);

  res.status(statusCode).json({
    success: false,
    error: err.message || 'Internal Server Error',
    ...(config.nodeEnv === 'development' ? { stack: err.stack } : {})
  });
}
