import { usersStore, projectsStore, reviewsStore, reportsStore, auditLogsStore } from './jsonStore.js';

export const statsService = {
  async getCandidateStats(candidateId) {
    const projects = await projectsStore.find(p => p.candidateId === candidateId);
    const reports = await reportsStore.find(r => r.candidateId === candidateId);

    const totalProjects = projects.length;
    const pendingReviews = projects.filter(p => p.status === 'Submitted' || p.status === 'Under Review').length;
    const completedReviews = projects.filter(p => p.status === 'Reviewed').length;
    const publishedReports = reports.length;
    const topScore = reports.length > 0 ? Math.max(...reports.map(r => r.totalScore)) : 0;

    return {
      totalProjects,
      pendingReviews,
      completedReviews,
      publishedReports,
      topScore
    };
  },

  async getReviewerStats(reviewerId) {
    const reviews = await reviewsStore.readAll();
    const myReviews = reviewerId ? reviews.filter(r => r.reviewerId === reviewerId || reviewerId === 'all') : reviews;

    return {
      assignedProjects: myReviews.length,
      pendingReviews: myReviews.filter(r => r.status === 'Pending' || r.status === 'In Progress').length,
      completedReviews: myReviews.filter(r => r.status === 'Completed').length,
      draftEvaluations: myReviews.filter(r => r.status === 'In Progress').length
    };
  },

  async getRecruiterStats() {
    const candidates = await usersStore.find(u => u.role === 'Candidate');
    const reports = await reportsStore.readAll();

    return {
      totalCandidates: candidates.length,
      verifiedReportsCount: reports.length,
      highPerformingCount: candidates.filter(c => (c.topScorePercentage || 0) >= 90).length
    };
  },

  async getAdminStats() {
    const users = await usersStore.readAll();
    const projects = await projectsStore.readAll();
    const reviews = await reviewsStore.readAll();
    const reports = await reportsStore.readAll();

    const categoryDistribution = {};
    projects.forEach(p => {
      categoryDistribution[p.category] = (categoryDistribution[p.category] || 0) + 1;
    });

    return {
      totalUsers: users.length,
      totalProjects: projects.length,
      pendingReviews: reviews.filter(r => r.status === 'Pending' || r.status === 'In Progress').length,
      publishedReports: reports.length,
      categoryDistribution
    };
  }
};
