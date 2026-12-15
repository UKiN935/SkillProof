import { reportsStore } from './jsonStore.js';

export const reportService = {
  async listReports({ search = '', candidateId = null } = {}) {
    let items = await reportsStore.readAll();

    if (candidateId) {
      items = items.filter(r => r.candidateId === candidateId);
    }

    if (search && search.trim()) {
      const q = search.trim().toLowerCase();
      items = items.filter(r =>
        r.projectTitle.toLowerCase().includes(q) ||
        r.candidateName.toLowerCase().includes(q) ||
        r.technologies.some(t => t.toLowerCase().includes(q))
      );
    }

    return items;
  },

  async getReportById(id) {
    const report = await reportsStore.findOne(r => r.id === id || r.projectId === id);
    if (!report) {
      const error = new Error(`Evaluation report with ID '${id}' not found.`);
      error.statusCode = 404;
      throw error;
    }
    return report;
  }
};
