import { Router } from 'express';
import { usersStore, auditLogsStore } from '../services/jsonStore.js';
import { statsService } from '../services/statsService.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { requireRole } from '../middleware/roleMiddleware.js';

const router = Router();

// All admin routes require Authentication and Admin role
router.use(authenticate, requireRole('Admin'));

// GET /api/admin/users
router.get('/users', async (req, res, next) => {
  try {
    const { role, search } = req.query;
    let users = await usersStore.readAll();

    if (role && role !== 'All') {
      users = users.filter(u => u.role === role);
    }

    if (search && search.trim()) {
      const q = search.trim().toLowerCase();
      users = users.filter(u =>
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        (u.headline && u.headline.toLowerCase().includes(q))
      );
    } 

    const sanitized = users.map(u => {
      const { passwordHash, ...safe } = u;
      return safe;
    });

    res.status(200).json({
      success: true,
      data: {
        users: sanitized
      }
    });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/admin/users/:id/role
router.patch('/users/:id/role', async (req, res, next) => {
  try {
    const { role } = req.body;
    const allowed = ['Candidate', 'Reviewer', 'Recruiter', 'Admin'];
    if (!allowed.includes(role)) {
      return res.status(400).json({
        success: false,
        error: `Invalid role. Must be one of: ${allowed.join(', ')}`
      });
    }

    const updated = await usersStore.update(req.params.id, { role });
    if (!updated) {
      return res.status(404).json({
        success: false,
        error: 'User not found.'
      });
    }

    const { passwordHash, ...sanitized } = updated;
    res.status(200).json({
      success: true,
      message: `User role updated to ${role}.`,
      data: {
        user: sanitized
      }
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/admin/activity - audit trail
router.get('/activity', async (req, res, next) => {
  try {
    const { category, search } = req.query;
    let logs = await auditLogsStore.readAll();

    if (category && category !== 'All') {
      logs = logs.filter(l => l.category === category);
    }
    if (search && search.trim()) {
      const q = search.trim().toLowerCase();
      logs = logs.filter(l =>
        l.action.toLowerCase().includes(q) ||
        l.details.toLowerCase().includes(q) ||
        l.user.toLowerCase().includes(q)
      );
    }

    res.status(200).json({
      success: true,
      data: {
        activity: logs
      }
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/admin/stats
router.get('/stats', async (req, res, next) => {
  try {
    const stats = await statsService.getAdminStats();
    res.status(200).json({
      success: true,
      data: {
        stats
      }
    });
  } catch (err) {
    next(err);
  }
});

export default router;
