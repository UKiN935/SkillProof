import { usersStore, sessionsStore } from '../services/jsonStore.js';
import { config } from '../config/env.js';

/**
 * ST1 Syllabus Concept: Authentication middleware & token verification
 */
export async function authenticate(req, res, next) {
  try {
    let token = null;

    // Check Authorization header: Bearer <token>
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1];
    } else if (req.headers['x-session-token']) {
      token = req.headers['x-session-token'];
    } else if (req.query && req.query.token) {
      token = req.query.token;
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required. No authorization token provided.'
      });
    }

    // Look up session in session store
    const session = await sessionsStore.findOne(s => s.token === token);
    if (!session) {
      return res.status(401).json({
        success: false,
        error: 'Invalid or expired session token.'
      });
    }

    // Check expiration
    const now = new Date();
    const expiresAt = new Date(session.expiresAt);
    if (now > expiresAt) {
      await sessionsStore.delete(session.id);
      return res.status(401).json({
        success: false,
        error: 'Session has expired. Please log in again.'
      });
    }

    // Look up user
    const user = await usersStore.findById(session.userId);
    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'Associated user account no longer exists.'
      });
    }

    // Sanitize user (strip passwordHash)
    const { passwordHash, ...sanitizedUser } = user;
    req.user = sanitizedUser;
    req.session = session;
    next();
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: `Authentication internal error: ${err.message}`
    });
  }
}

export async function optionalAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    let token = null;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1];
    } else if (req.headers['x-session-token']) {
      token = req.headers['x-session-token'];
    }

    if (token) {
      const session = await sessionsStore.findOne(s => s.token === token);
      if (session && new Date() <= new Date(session.expiresAt)) {
        const user = await usersStore.findById(session.userId);
        if (user) {
          const { passwordHash, ...sanitized } = user;
          req.user = sanitized;
        }
      }
    }
    next();
  } catch (err) {
    next();
  }
}
