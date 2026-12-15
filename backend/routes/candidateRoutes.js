import { Router } from 'express';
import { candidateService } from '../services/candidateService.js';
import { optionalAuth } from '../middleware/authMiddleware.js';

const router = Router();

// GET /api/candidates - directory
router.get('/', optionalAuth, async (req, res, next) => {
  try {
    const { search, skill, scoreFilter, sortBy, page, limit } = req.query;
    const result = await candidateService.listCandidates({
      search,
      skill,
      scoreFilter,
      sortBy,
      page: page ? parseInt(page, 10) : 1,
      limit: limit ? parseInt(limit, 10) : 20
    });
    res.status(200).json({
      success: true,
      data: result
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/candidates/compare - compare up to 3 candidates
router.get('/compare', optionalAuth, async (req, res, next) => {
  try {
    const ids = req.query.ids ? req.query.ids.split(',') : [];
    const comparison = await candidateService.compareCandidates(ids);
    res.status(200).json({
      success: true,
      data: {
        candidates: comparison
      }
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/candidates/:id - public candidate profile
router.get('/:id', optionalAuth, async (req, res, next) => {
  try {
    const candidate = await candidateService.getCandidateById(req.params.id);
    res.status(200).json({
      success: true,
      data: {
        candidate
      }
    });
  } catch (err) {
    next(err);
  }
});

export default router;
