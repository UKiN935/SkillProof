import { assessmentsStore } from './jsonStore.js';
import { eventBus, EVENTS } from '../events/appEvents.js';
import { generateUUID } from '../utils/cryptoUtil.js';

export const assessmentService = {
  async listAssessments({ candidateId, reviewerId } = {}) {
    let items = await assessmentsStore.readAll();
    if (candidateId) {
      items = items.filter(a => a.candidateId === candidateId);
    }
    if (reviewerId) {
      items = items.filter(a => a.reviewerId === reviewerId || reviewerId === 'all');
    }
    return items;
  },

  async getAssessmentById(id) {
    const assessment = await assessmentsStore.findOne(a => a.id === id || a.projectId === id);
    if (!assessment) {
      const error = new Error(`Assessment with ID '${id}' not found.`);
      error.statusCode = 404;
      throw error;
    }
    return assessment;
  },

  async addQuestion(assessmentId, { type, question }) {
    const asm = await this.getAssessmentById(assessmentId);

    const newQuestion = {
      id: `q-${Date.now()}-${generateUUID().slice(0, 4)}`,
      type: type || 'Technical Explanation',
      question: question.trim(),
      candidateAnswer: '',
      reviewerFeedback: '',
      score: 0,
      status: 'Unanswered'
    };

    const updatedQuestions = [...asm.questions, newQuestion];
    await assessmentsStore.update(asm.id, { questions: updatedQuestions });
    return newQuestion;
  },

  async submitAnswer(assessmentId, questionId, answer, candidateUser) {
    const asm = await this.getAssessmentById(assessmentId);

    if (candidateUser.role !== 'Admin' && asm.candidateId !== candidateUser.id) {
      const error = new Error('Unauthorized: You can only answer questions on your own assessment.');
      error.statusCode = 403;
      throw error;
    }

    const questionIndex = asm.questions.findIndex(q => q.id === questionId);
    if (questionIndex === -1) {
      const error = new Error(`Question #${questionId} not found in this assessment.`);
      error.statusCode = 404;
      throw error;
    }

    asm.questions[questionIndex].candidateAnswer = answer;
    asm.questions[questionIndex].status = 'Submitted';

    const updated = await assessmentsStore.update(asm.id, {
      questions: asm.questions,
      submittedAnswersAt: new Date().toISOString().split('T')[0]
    });

    eventBus.emit(EVENTS.QUESTION_ANSWERED, {
      assessment: updated,
      questionId,
      candidate: candidateUser
    });

    return updated;
  }
};
