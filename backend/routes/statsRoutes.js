import { Router } from 'express';
import { statsService } from '../services/statsService.js';
import { authenticate } from '../middleware/authMiddleware.js';

const router = Router();

// GET /api/stats/dashboard - returns metrics based on current user role
router.get('/dashboard', authenticate, async (req, res, next) => {
  try {
    let stats = {};
    if (req.user.role === 'Candidate') {
      stats = await statsService.getCandidateStats(req.user.id);
    } else if (req.user.role === 'Reviewer') {
      stats = await statsService.getReviewerStats(req.user.id);
    } else if (req.user.role === 'Recruiter') {
      stats = await statsService.getRecruiterStats();
    } else if (req.user.role === 'Admin') {
      stats = await statsService.getAdminStats();
    }

    res.status(200).json({
      success: true,
      data: {
        role: req.user.role,
        stats
      }
    });
  } catch (err) {
    next(err);
  }
});

export default router;
