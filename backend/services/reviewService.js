import { reviewsStore, projectsStore, reportsStore, usersStore } from './jsonStore.js';
import { eventBus, EVENTS } from '../events/appEvents.js';
import { generateUUID } from '../utils/cryptoUtil.js';

export const reviewService = {
  async listAssignments({ reviewerId, status } = {}) {
    let items = await reviewsStore.readAll();
    if (reviewerId) {
      items = items.filter(r => r.reviewerId === reviewerId || reviewerId === 'all');
    }
    if (status && status !== 'All') {
      items = items.filter(r => r.status.toLowerCase() === status.toLowerCase());
    }
    return items;
  },

  async getReviewById(id) {
    const review = await reviewsStore.findOne(r => r.id === id || r.projectId === id);
    if (!review) {
      const error = new Error(`Review with ID '${id}' not found.`);
      error.statusCode = 404;
      throw error;
    }
    return review;
  },

  async saveDraft(id, reviewerUser, { rubric, strengths, areasForImprovement, overallFeedback }) {
    const review = await this.getReviewById(id);

    const updatedRubric = rubric || review.rubric;
    const totalScore = Object.values(updatedRubric).reduce((a, b) => Number(a) + Number(b), 0);
    const percentage = Math.round((totalScore / 30) * 100);

    const updated = await reviewsStore.update(review.id, {
      rubric: updatedRubric,
      strengths: Array.isArray(strengths) ? strengths : review.strengths,
      areasForImprovement: Array.isArray(areasForImprovement) ? areasForImprovement : review.areasForImprovement,
      overallFeedback: overallFeedback !== undefined ? overallFeedback : review.overallFeedback,
      totalScore,
      percentage,
      status: 'In Progress'
    });

    // Also update project status to 'Under Review'
    await projectsStore.update(review.projectId, { status: 'Under Review' });

    return updated;
  },

  async requestChanges(id, reviewerUser, feedbackText) {
    const review = await this.getReviewById(id);
    const project = await projectsStore.findById(review.projectId);

    const updatedReview = await reviewsStore.update(review.id, {
      status: 'Changes Requested',
      overallFeedback: feedbackText
    });

    await projectsStore.update(review.projectId, { status: 'Changes Requested' });

    eventBus.emit(EVENTS.CHANGES_REQUESTED, {
      review: updatedReview,
      project,
      feedback: feedbackText,
      reviewer: reviewerUser
    });

    return updatedReview;
  },

  async publishEvaluation(id, reviewerUser, evaluationData) {
    const review = await this.getReviewById(id);
    const project = await projectsStore.findById(review.projectId);

    const rubric = evaluationData.rubric || review.rubric;
    const totalScore = Object.values(rubric).reduce((a, b) => Number(a) + Number(b), 0);
    const percentage = Math.round((totalScore / 30) * 100);

    const reportId = `rep-${Date.now()}-${generateUUID().slice(0, 4)}`;
    const pubDate = new Date().toISOString().split('T')[0];

    // Create Report
    const report = {
      id: reportId,
      candidateId: review.candidateId,
      candidateName: review.candidateName,
      candidateAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250",
      candidateHeadline: "Verified Software Engineer",
      projectId: review.projectId,
      projectTitle: review.projectTitle,
      projectDescription: project?.description || "Technical project evaluated on SkillProof.",
      technologies: project?.technologies || review.technologies || [],
      githubUrl: project?.githubUrl || "https://github.com/skillproof",
      liveDemoUrl: project?.liveDemoUrl || "",
      evidenceLinks: project?.evidenceLinks || [],
      reviewerId: reviewerUser.id,
      reviewerName: reviewerUser.name,
      reviewerTitle: reviewerUser.headline || "Principal Technical Architect",
      publishedAt: pubDate,
      totalScore,
      percentage,
      rubric,
      strengths: evaluationData.strengths || review.strengths || [],
      areasForImprovement: evaluationData.areasForImprovement || review.areasForImprovement || [],
      overallFeedback: evaluationData.overallFeedback || review.overallFeedback || "Evaluation verified.",
      questionsAndAnswers: [],
      isPublic: true
    };

    await reportsStore.create(report);

    // Update Review item
    await reviewsStore.update(review.id, {
      status: 'Completed',
      completedDate: pubDate,
      totalScore,
      percentage,
      reportId,
      rubric,
      strengths: report.strengths,
      areasForImprovement: report.areasForImprovement,
      overallFeedback: report.overallFeedback
    });

    // Update Project
    await projectsStore.update(review.projectId, {
      status: 'Reviewed',
      reportId: report.id
    });

    // Update Candidate stats
    const candidate = await usersStore.findById(review.candidateId);
    if (candidate) {
      await usersStore.update(candidate.id, {
        publishedReportsCount: (candidate.publishedReportsCount || 0) + 1,
        topScore: Math.max(candidate.topScore || 0, totalScore),
        topScorePercentage: Math.max(candidate.topScorePercentage || 0, percentage)
      });
    }

    eventBus.emit(EVENTS.EVALUATION_PUBLISHED, { report, reviewer: reviewerUser });

    return report;
  }
};
