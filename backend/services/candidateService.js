import { usersStore, reportsStore, projectsStore } from './jsonStore.js';

export const candidateService = {
  async listCandidates({ search = '', skill = 'All', scoreFilter = 'All', sortBy = 'score', page = 1, limit = 20 } = {}) {
    let items = await usersStore.find(u => u.role === 'Candidate');

    if (search && search.trim()) {
      const q = search.trim().toLowerCase();
      items = items.filter(c =>
        c.name.toLowerCase().includes(q) ||
        (c.headline && c.headline.toLowerCase().includes(q)) ||
        (c.skills && c.skills.some(s => s.toLowerCase().includes(q)))
      );
    }

    if (skill && skill !== 'All') {
      items = items.filter(c => c.skills && c.skills.includes(skill));
    }

    if (scoreFilter && scoreFilter !== 'All') {
      const min = parseInt(scoreFilter, 10);
      items = items.filter(c => (c.topScorePercentage || 0) >= min);
    }

    // Sort
    items.sort((a, b) => {
      if (sortBy === 'score') return (b.topScore || 0) - (a.topScore || 0);
      if (sortBy === 'projects') return (b.projectCount || 0) - (a.projectCount || 0);
      return a.name.localeCompare(b.name);
    });

    const total = items.length;
    const startIndex = (page - 1) * limit;
    const paginated = items.slice(startIndex, startIndex + limit).map(c => {
      const { passwordHash, ...sanitized } = c;
      return sanitized;
    });

    return {
      candidates: paginated,
      total,
      page: parseInt(page, 10),
      totalPages: Math.ceil(total / limit)
    };
  },

  async getCandidateById(id) {
    const candidate = await usersStore.findById(id);
    if (!candidate || candidate.role !== 'Candidate') {
      const error = new Error(`Candidate with ID '${id}' not found.`);
      error.statusCode = 404;
      throw error;
    }

    const { passwordHash, ...sanitized } = candidate;
    const candidateProjects = await projectsStore.find(p => p.candidateId === id && p.status !== 'Draft');
    const candidateReports = await reportsStore.find(r => r.candidateId === id && r.isPublic);

    return {
      ...sanitized,
      projects: candidateProjects,
      reports: candidateReports
    };
  },

  async compareCandidates(ids) {
    if (!Array.isArray(ids) || ids.length === 0) {
      return [];
    }
    const cleanIds = ids.slice(0, 3);
    const results = [];

    for (const id of cleanIds) {
      const user = await usersStore.findById(id);
      if (user) {
        const { passwordHash, ...sanitized } = user;
        const reports = await reportsStore.find(r => r.candidateId === id);
        results.push({
          ...sanitized,
          reports
        });
      }
    }
    return results;
  }
};
