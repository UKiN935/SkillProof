import { Router } from 'express';
import { reportService } from '../services/reportService.js';
import { optionalAuth } from '../middleware/authMiddleware.js';

const router = Router();

// GET /api/reports - list public reports
router.get('/', optionalAuth, async (req, res, next) => {
  try {
    const { search, candidateId } = req.query;
    const reports = await reportService.listReports({ search, candidateId });
    res.status(200).json({
      success: true,
      data: {
        reports
      }
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/reports/:id - single report
router.get('/:id', optionalAuth, async (req, res, next) => {
  try {
    const report = await reportService.getReportById(req.params.id);
    res.status(200).json({
      success: true,
      data: {
        report
      }
    });
  } catch (err) {
    next(err);
  }
});

export default router;
