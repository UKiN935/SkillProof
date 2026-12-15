import { Router } from 'express';
import { reviewService } from '../services/reviewService.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { requireRole } from '../middleware/roleMiddleware.js';
import { validateRubricScores } from '../middleware/validationMiddleware.js';

const router = Router();

// GET /api/reviews - list assignments
router.get('/', authenticate, requireRole('Reviewer', 'Admin'), async (req, res, next) => {
  try {
    const { status } = req.query;
    const reviewerId = req.user.role === 'Admin' ? null : req.user.id;
    const reviews = await reviewService.listAssignments({ reviewerId, status });
    res.status(200).json({
      success: true,
      data: {
        reviews
      }
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/reviews/:id - single review
router.get('/:id', authenticate, async (req, res, next) => {
  try {
    const review = await reviewService.getReviewById(req.params.id);
    res.status(200).json({
      success: true,
      data: {
        review
      }
    });
  } catch (err) {
    next(err);
  }
});

// PUT /api/reviews/:id/draft - save evaluation draft
router.put('/:id/draft', authenticate, requireRole('Reviewer', 'Admin'), validateRubricScores, async (req, res, next) => {
  try {
    const updated = await reviewService.saveDraft(req.params.id, req.user, req.body);
    res.status(200).json({
      success: true,
      message: 'Review draft saved successfully.',
      data: {
        review: updated
      }
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/reviews/:id/request-changes - request revisions
router.post('/:id/request-changes', authenticate, requireRole('Reviewer', 'Admin'), async (req, res, next) => {
  try {
    const { feedback } = req.body;
    if (!feedback || !feedback.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Feedback is required when requesting changes.'
      });
    }

    const updated = await reviewService.requestChanges(req.params.id, req.user, feedback.trim());
    res.status(200).json({
      success: true,
      message: 'Changes requested from candidate.',
      data: {
        review: updated
      }
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/reviews/:id/publish - publish evaluation report
router.post('/:id/publish', authenticate, requireRole('Reviewer', 'Admin'), validateRubricScores, async (req, res, next) => {
  try {
    const report = await reviewService.publishEvaluation(req.params.id, req.user, req.body);
    res.status(201).json({
      success: true,
      message: 'Evaluation report published successfully.',
      data: {
        report
      }
    });
  } catch (err) {
    next(err);
  }
});

export default router;
