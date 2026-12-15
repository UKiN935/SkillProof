import { Router } from 'express';
import { notificationsStore } from '../services/jsonStore.js';
import { authenticate } from '../middleware/authMiddleware.js';

const router = Router();

// GET /api/notifications
router.get('/', authenticate, async (req, res, next) => {
  try {
    const all = await notificationsStore.readAll();
    // Return notifications relevant to user's ID or user's role
    const userNotifs = all.filter(n =>
      n.userId === req.user.id ||
      n.targetRole === req.user.role ||
      req.user.role === 'Admin'
    );
    res.status(200).json({
      success: true,
      data: {
        notifications: userNotifs,
        unreadCount: userNotifs.filter(n => !n.read).length
      }
    });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/notifications/:id/read
router.patch('/:id/read', authenticate, async (req, res, next) => {
  try {
    const updated = await notificationsStore.update(req.params.id, { read: true });
    res.status(200).json({
      success: true,
      data: {
        notification: updated
      }
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/notifications/read-all
router.post('/read-all', authenticate, async (req, res, next) => {
  try {
    const all = await notificationsStore.readAll();
    const updatedAll = all.map(n => {
      if (n.userId === req.user.id || n.targetRole === req.user.role || req.user.role === 'Admin') {
        return { ...n, read: true };
      }
      return n;
    });
    await notificationsStore.writeAll(updatedAll);
    res.status(200).json({
      success: true,
      message: 'All notifications marked as read.'
    });
  } catch (err) {
    next(err);
  }
});

export default router;
