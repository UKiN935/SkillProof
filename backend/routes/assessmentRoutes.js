import { Router } from 'express';
import { assessmentService } from '../services/assessmentService.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { requireRole } from '../middleware/roleMiddleware.js';

const router = Router();

// GET /api/assessments - list assessments
router.get('/', authenticate, async (req, res, next) => {
  try {
    const candidateId = req.user.role === 'Candidate' ? req.user.id : null;
    const reviewerId = req.user.role === 'Reviewer' ? req.user.id : null;
    const assessments = await assessmentService.listAssessments({ candidateId, reviewerId });
    res.status(200).json({
      success: true,
      data: {
        assessments
      }
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/assessments/:id - single assessment
router.get('/:id', authenticate, async (req, res, next) => {
  try {
    const assessment = await assessmentService.getAssessmentById(req.params.id);
    res.status(200).json({
      success: true,
      data: {
        assessment
      }
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/assessments/:id/questions - reviewer adds technical question
router.post('/:id/questions', authenticate, requireRole('Reviewer', 'Admin'), async (req, res, next) => {
  try {
    const { question, type } = req.body;
    if (!question || !question.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Question text is required.'
      });
    }

    const newQuestion = await assessmentService.addQuestion(req.params.id, { question, type });
    res.status(201).json({
      success: true,
      message: 'Question added to assessment queue.',
      data: {
        question: newQuestion
      }
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/assessments/:id/questions/:questionId/answer - candidate submits answer
router.post('/:id/questions/:questionId/answer', authenticate, requireRole('Candidate', 'Admin'), async (req, res, next) => {
  try {
    const { answer } = req.body;
    if (!answer || !answer.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Answer text is required.'
      });
    }

    const updated = await assessmentService.submitAnswer(req.params.id, req.params.questionId, answer.trim(), req.user);
    res.status(200).json({
      success: true,
      message: 'Technical answer submitted.',
      data: {
        assessment: updated
      }
    });
  } catch (err) {
    next(err);
  }
});

export default router;
