import { Router } from 'express';
import { projectService } from '../services/projectService.js';
import { authenticate, optionalAuth } from '../middleware/authMiddleware.js';
import { requireRole } from '../middleware/roleMiddleware.js';
import { validateProject } from '../middleware/validationMiddleware.js';

const router = Router();

// GET /api/projects - list with search & pagination
router.get('/', optionalAuth, async (req, res, next) => {
  try {
    const { search, category, status, page, limit } = req.query;
    const result = await projectService.listProjects({
      search,
      category,
      status,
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

// GET /api/projects/my - candidate projects
router.get('/my', authenticate, requireRole('Candidate', 'Admin'), async (req, res, next) => {
  try {
    const myProjects = await projectService.getMyProjects(req.user.id);
    res.status(200).json({
      success: true,
      data: {
        projects: myProjects
      }
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/projects/:id - single project
router.get('/:id', optionalAuth, async (req, res, next) => {
  try {
    const project = await projectService.getProjectById(req.params.id);
    res.status(200).json({
      success: true,
      data: {
        project
      }
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/projects - create new project
router.post('/', authenticate, requireRole('Candidate', 'Admin'), validateProject, async (req, res, next) => {
  try {
    const project = await projectService.createProject(req.user, req.body);
    res.status(201).json({
      success: true,
      message: 'Project created successfully.',
      data: {
        project
      }
    });
  } catch (err) {
    next(err);
  }
});

// PUT /api/projects/:id - update project
router.put('/:id', authenticate, async (req, res, next) => {
  try {
    const updated = await projectService.updateProject(req.params.id, req.user, req.body);
    res.status(200).json({
      success: true,
      message: 'Project updated successfully.',
      data: {
        project: updated
      }
    });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/projects/:id - delete draft project
router.delete('/:id', authenticate, async (req, res, next) => {
  try {
    await projectService.deleteProject(req.params.id, req.user);
    res.status(200).json({
      success: true,
      message: 'Project deleted successfully.'
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/projects/:id/submit - submit for evaluation
router.post('/:id/submit', authenticate, requireRole('Candidate', 'Admin'), async (req, res, next) => {
  try {
    const submitted = await projectService.submitProject(req.params.id, req.user);
    res.status(200).json({
      success: true,
      message: 'Project submitted for reviewer evaluation.',
      data: {
        project: submitted
      }
    });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/projects/:id/moderate - admin moderation
router.patch('/:id/moderate', authenticate, requireRole('Admin'), async (req, res, next) => {
  try {
    const moderated = await projectService.moderateProject(req.params.id, req.body, req.user);
    res.status(200).json({
      success: true,
      message: 'Project moderation status updated.',
      data: {
        project: moderated
      }
    });
  } catch (err) {
    next(err);
  }
});

export default router;
