import EventEmitter from 'node:events';
import { notificationsStore, auditLogsStore } from '../services/jsonStore.js';
import { generateUUID } from '../utils/cryptoUtil.js';
import { logger } from '../utils/logger.js';

/**
 * ST1 Syllabus Concept: Node.js events module (EventEmitter)
 * Orchestrates cross-cutting asynchronous workflows: notification dispatch and audit logging.
 */
class AppEventBus extends EventEmitter {}

export const eventBus = new AppEventBus();

// Event Types constants
export const EVENTS = {
  USER_REGISTERED: 'user:registered',
  PROJECT_CREATED: 'project:created',
  PROJECT_SUBMITTED: 'project:submitted',
  REVIEW_ASSIGNED: 'review:assigned',
  CHANGES_REQUESTED: 'review:changes_requested',
  EVALUATION_PUBLISHED: 'evaluation:published',
  QUESTION_ANSWERED: 'assessment:question_answered'
};

// Wire up event listeners
eventBus.on(EVENTS.USER_REGISTERED, async ({ user }) => {
  try {
    await auditLogsStore.create({
      id: `act-${Date.now()}`,
      timestamp: new Date().toISOString(),
      user: user.name,
      role: user.role,
      action: 'Account Registered',
      details: `${user.name} created a new ${user.role} account.`,
      category: 'System',
      targetId: user.id
    });
  } catch (err) {
    logger.error('Error in USER_REGISTERED event listener:', err.message);
  }
});

eventBus.on(EVENTS.PROJECT_SUBMITTED, async ({ project, candidate }) => {
  try {
    // 1. Audit log
    await auditLogsStore.create({
      id: `act-${Date.now()}`,
      timestamp: new Date().toISOString(),
      user: candidate.name,
      role: 'Candidate',
      action: 'Submitted Project for Verification',
      details: `Submitted '${project.title}' (${project.category}) with evidence links.`,
      category: 'Project',
      targetId: project.id
    });

    // 2. Candidate notification
    await notificationsStore.create({
      id: `notif-${Date.now()}-${generateUUID().slice(0, 4)}`,
      userId: candidate.id,
      targetRole: 'Candidate',
      type: 'project_submitted',
      title: 'Project Queued for Evaluation',
      message: `'${project.title}' has been submitted and queued for peer reviewer evaluation.`,
      link: `/candidate/projects/${project.id}`,
      read: false,
      category: 'Project',
      timestamp: new Date().toISOString()
    });

    // 3. Reviewer notification to reviewers
    await notificationsStore.create({
      id: `notif-${Date.now() + 1}-${generateUUID().slice(0, 4)}`,
      userId: 'rev-1',
      targetRole: 'Reviewer',
      type: 'assignment_new',
      title: 'New Submission for Evaluation',
      message: `${candidate.name} submitted '${project.title}' for verification.`,
      link: `/reviewer/projects/${project.id}`,
      read: false,
      category: 'Assignment',
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    logger.error('Error in PROJECT_SUBMITTED event listener:', err.message);
  }
});

eventBus.on(EVENTS.CHANGES_REQUESTED, async ({ review, project, feedback, reviewer }) => {
  try {
    await auditLogsStore.create({
      id: `act-${Date.now()}`,
      timestamp: new Date().toISOString(),
      user: reviewer.name,
      role: 'Reviewer',
      action: 'Requested Changes on Project',
      details: `Revisions requested for '${project.title}': ${feedback.slice(0, 60)}...`,
      category: 'Review',
      targetId: review.id
    });

    await notificationsStore.create({
      id: `notif-${Date.now()}-${generateUUID().slice(0, 4)}`,
      userId: project.candidateId,
      targetRole: 'Candidate',
      type: 'changes_requested',
      title: 'Revisions Requested on Project',
      message: `Reviewer ${reviewer.name} requested changes on '${project.title}': ${feedback.slice(0, 75)}...`,
      link: `/candidate/projects/${project.id}`,
      read: false,
      category: 'Review',
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    logger.error('Error in CHANGES_REQUESTED event listener:', err.message);
  }
});

eventBus.on(EVENTS.EVALUATION_PUBLISHED, async ({ report, reviewer }) => {
  try {
    await auditLogsStore.create({
      id: `act-${Date.now()}`,
      timestamp: new Date().toISOString(),
      user: reviewer.name,
      role: 'Reviewer',
      action: 'Published Evaluation Report',
      details: `Published report for '${report.projectTitle}' with verified score of ${report.totalScore}/30 (${report.percentage}%)`,
      category: 'Evaluation',
      targetId: report.id
    });

    // Candidate notification
    await notificationsStore.create({
      id: `notif-${Date.now()}-${generateUUID().slice(0, 4)}`,
      userId: report.candidateId,
      targetRole: 'Candidate',
      type: 'report_published',
      title: 'Evaluation Report Published',
      message: `Your project '${report.projectTitle}' received a verified score of ${report.totalScore}/30 (${report.percentage}%).`,
      link: `/reports/${report.id}`,
      read: false,
      category: 'Assessment',
      timestamp: new Date().toISOString()
    });

    // Recruiter public broadcast notification
    await notificationsStore.create({
      id: `notif-${Date.now() + 1}-${generateUUID().slice(0, 4)}`,
      userId: 'rec-1',
      targetRole: 'Recruiter',
      type: 'new_candidate_report',
      title: 'New High-Score Demonstration Report',
      message: `${report.candidateName} completed verification for '${report.projectTitle}' (${report.percentage}%).`,
      link: `/reports/${report.id}`,
      read: false,
      category: 'Talent',
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    logger.error('Error in EVALUATION_PUBLISHED event listener:', err.message);
  }
});

eventBus.on(EVENTS.QUESTION_ANSWERED, async ({ assessment, questionId, candidate }) => {
  try {
    await auditLogsStore.create({
      id: `act-${Date.now()}`,
      timestamp: new Date().toISOString(),
      user: candidate.name,
      role: 'Candidate',
      action: 'Submitted Technical Defense Answer',
      details: `Candidate submitted technical answer for question #${questionId} on '${assessment.projectTitle}'`,
      category: 'Assessment',
      targetId: assessment.id
    });

    await notificationsStore.create({
      id: `notif-${Date.now()}-${generateUUID().slice(0, 4)}`,
      userId: assessment.reviewerId || 'rev-1',
      targetRole: 'Reviewer',
      type: 'answer_submitted',
      title: 'Candidate Answered Technical Question',
      message: `${candidate.name} submitted technical answers for '${assessment.projectTitle}'.`,
      link: `/reviewer/questions`,
      read: false,
      category: 'Assessment',
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    logger.error('Error in QUESTION_ANSWERED event listener:', err.message);
  }
});
