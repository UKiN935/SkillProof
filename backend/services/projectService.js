import { projectsStore, usersStore, reviewsStore, assessmentsStore } from './jsonStore.js';
import { eventBus, EVENTS } from '../events/appEvents.js';
import { generateUUID } from '../utils/cryptoUtil.js';

export const projectService = {
  async listProjects({ search = '', category = 'All', status = 'All', page = 1, limit = 20 } = {}) {
    let items = await projectsStore.readAll();

    if (search && search.trim()) {
      const q = search.trim().toLowerCase();
      items = items.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.candidateName && p.candidateName.toLowerCase().includes(q)) ||
        (p.technologies && p.technologies.some(t => t.toLowerCase().includes(q)))
      );
    }

    if (category && category !== 'All') {
      items = items.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }

    if (status && status !== 'All') {
      items = items.filter(p => p.status.toLowerCase() === status.toLowerCase());
    }

    const total = items.length;
    const startIndex = (page - 1) * limit;
    const paginated = items.slice(startIndex, startIndex + limit);

    return {
      projects: paginated,
      total,
      page: parseInt(page, 10),
      totalPages: Math.ceil(total / limit)
    };
  },

  async getMyProjects(candidateId) {
    return projectsStore.find(p => p.candidateId === candidateId);
  },

  async getProjectById(id) {
    const project = await projectsStore.findById(id);
    if (!project) {
      const error = new Error(`Project with ID '${id}' not found.`);
      error.statusCode = 404;
      throw error;
    }
    return project;
  },

  async createProject(candidate, data) {
    const newId = `proj-${Date.now()}-${generateUUID().slice(0, 4)}`;
    const now = new Date().toISOString().split('T')[0];

    const newProject = {
      id: newId,
      candidateId: candidate.id,
      candidateName: candidate.name,
      title: data.title.trim(),
      description: data.description.trim(),
      category: data.category || 'Full-stack',
      technologies: Array.isArray(data.technologies) ? data.technologies : [],
      githubUrl: data.githubUrl || '',
      liveDemoUrl: data.liveDemoUrl || '',
      evidenceLinks: Array.isArray(data.evidenceLinks) ? data.evidenceLinks : [],
      individualContribution: data.individualContribution || '',
      challengesAndSolutions: data.challengesAndSolutions || '',
      status: data.status === 'Submitted' ? 'Submitted' : 'Draft',
      submittedAt: data.status === 'Submitted' ? now : null,
      updatedAt: now,
      assessmentId: null,
      reportId: null
    };

    await projectsStore.create(newProject);

    // Update candidate project count
    const candidateRecord = await usersStore.findById(candidate.id);
    if (candidateRecord) {
      await usersStore.update(candidate.id, {
        projectCount: (candidateRecord.projectCount || 0) + 1
      });
    }

    if (newProject.status === 'Submitted') {
      await this.initReviewAndAssessment(newProject, candidate);
      eventBus.emit(EVENTS.PROJECT_SUBMITTED, { project: newProject, candidate });
    }

    return newProject;
  },

  async updateProject(id, user, updates) {
    const project = await this.getProjectById(id);

    // Enforce ownership: only the owner or an admin can update
    if (user.role !== 'Admin' && project.candidateId !== user.id) {
      const error = new Error('Unauthorized: You can only edit your own projects.');
      error.statusCode = 403;
      throw error;
    }

    const allowed = [
      'title', 'description', 'category', 'technologies',
      'githubUrl', 'liveDemoUrl', 'evidenceLinks',
      'individualContribution', 'challengesAndSolutions'
    ];

    const filtered = {};
    for (const key of allowed) {
      if (updates[key] !== undefined) filtered[key] = updates[key];
    }

    filtered.updatedAt = new Date().toISOString().split('T')[0];
    const updated = await projectsStore.update(id, filtered);
    return updated;
  },

  async deleteProject(id, user) {
    const project = await this.getProjectById(id);

    // Enforce ownership
    if (user.role !== 'Admin' && project.candidateId !== user.id) {
      const error = new Error('Unauthorized: You can only delete your own projects.');
      error.statusCode = 403;
      throw error;
    }

    // Only Draft projects can be deleted by candidates (preserve audit trail for evaluated submissions)
    if (user.role !== 'Admin' && project.status !== 'Draft') {
      const error = new Error(`Cannot delete project in '${project.status}' status. Only drafts can be deleted.`);
      error.statusCode = 400;
      throw error;
    }

    await projectsStore.delete(id);

    // Decrement candidate project count
    const candidateRecord = await usersStore.findById(project.candidateId);
    if (candidateRecord) {
      await usersStore.update(project.candidateId, {
        projectCount: Math.max(0, (candidateRecord.projectCount || 1) - 1)
      });
    }

    return true;
  },

  async submitProject(id, candidate) {
    const project = await this.getProjectById(id);

    if (project.candidateId !== candidate.id && candidate.role !== 'Admin') {
      const error = new Error('Unauthorized: You can only submit your own projects.');
      error.statusCode = 403;
      throw error;
    }

    const now = new Date().toISOString().split('T')[0];
    const updated = await projectsStore.update(id, {
      status: 'Submitted',
      submittedAt: project.submittedAt || now,
      updatedAt: now
    });

    await this.initReviewAndAssessment(updated, candidate);
    eventBus.emit(EVENTS.PROJECT_SUBMITTED, { project: updated, candidate });
    return updated;
  },

  async moderateProject(id, { status }, adminUser) {
    const validStatuses = ['Draft', 'Submitted', 'Under Review', 'Changes Requested', 'Reviewed'];
    if (!validStatuses.includes(status)) {
      const error = new Error(`Invalid status '${status}'. Must be one of: ${validStatuses.join(', ')}`);
      error.statusCode = 400;
      throw error;
    }

    const updated = await projectsStore.update(id, {
      status,
      updatedAt: new Date().toISOString().split('T')[0]
    });
    return updated;
  },

  async initReviewAndAssessment(project, candidate) {
    const existingReview = await reviewsStore.findOne(r => r.projectId === project.id);
    if (!existingReview) {
      const reviewItem = {
        id: `rev-item-${Date.now()}-${generateUUID().slice(0, 4)}`,
        projectId: project.id,
        candidateId: project.candidateId,
        candidateName: candidate.name,
        projectTitle: project.title,
        technologies: project.technologies,
        reviewerId: 'rev-1',
        reviewerName: 'Jordan Lee',
        reviewerTitle: 'Principal Distributed Systems Architect',
        status: 'Pending',
        assignedDate: new Date().toISOString().split('T')[0],
        completedDate: null,
        rubric: {
          codeQuality: 0,
          technicalUnderstanding: 0,
          problemSolving: 0,
          projectFunctionality: 0,
          evidenceQuality: 0,
          communication: 0
        },
        totalScore: 0,
        percentage: 0,
        strengths: [],
        areasForImprovement: [],
        overallFeedback: '',
        reportId: null
      };
      await reviewsStore.create(reviewItem);
    }

    const existingAssessment = await assessmentsStore.findOne(a => a.projectId === project.id);
    if (!existingAssessment) {
      const assessmentItem = {
        id: `asm-${Date.now()}-${generateUUID().slice(0, 4)}`,
        projectId: project.id,
        candidateId: project.candidateId,
        projectTitle: project.title,
        candidateName: candidate.name,
        reviewerId: 'rev-1',
        reviewerName: 'Jordan Lee',
        status: 'Pending',
        dueDate: new Date(Date.now() + 14 * 24 * 3600 * 1000).toISOString().split('T')[0],
        submittedAnswersAt: null,
        questions: [
          {
            id: `q-${Date.now()}-1`,
            type: 'Technical Explanation',
            question: `How does '${project.title}' handle concurrency, backpressure, or error recovery under peak loads?`,
            candidateAnswer: '',
            reviewerFeedback: '',
            score: 0,
            status: 'Unanswered'
          }
        ]
      };
      await assessmentsStore.create(assessmentItem);
    }
  }
};
