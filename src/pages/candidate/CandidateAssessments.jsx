import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuthDemo } from '../../context/AuthDemoContext';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../components/common/Toast';
import { AppShell } from '../../components/layout/AppShell';
import { Button } from '../../components/common/Button';
import { Textarea } from '../../components/common/Input';
import { StatusBadge, Badge } from '../../components/common/Badge';
import { EmptyState } from '../../components/common/Breadcrumbs';
import {
  FileCheck2,
  CheckCircle2,
  Clock,
  HelpCircle,
  ArrowRight,
  Send,
  Save,
  MessageSquare,
  AlertCircle
} from 'lucide-react';

export function CandidateAssessments() {
  const { id } = useParams();
  const { currentUser } = useAuthDemo();
  const { assessments, submitAssessmentAnswer, projects } = useAppData();
  const { addToast } = useToast();

  const candidateId = currentUser?.candidateId || "cand-1";
  const myAssessments = assessments.filter(a => a.candidateId === candidateId);

  // If ID in route, select that assessment; otherwise default to first or selected
  const [selectedAsmId, setSelectedAsmId] = useState(() => {
    return id || (myAssessments.length > 0 ? myAssessments[0].id : null);
  });

  const activeAssessment = assessments.find(a => a.id === selectedAsmId) || myAssessments[0];

  // Local answer drafts
  const [answers, setAnswers] = useState(() => {
    const initial = {};
    if (activeAssessment) {
      activeAssessment.questions.forEach(q => {
        initial[q.id] = q.candidateAnswer || '';
      });
    }
    return initial;
  });

  const handleAnswerChange = (qId, val) => {
    setAnswers(prev => ({ ...prev, [qId]: val }));
  };

  const handleSaveDraft = (qId) => {
    const text = answers[qId] || '';
    submitAssessmentAnswer(activeAssessment.id, qId, text);
    addToast({
      title: "Draft Saved",
      message: "Your answer draft has been stored locally.",
      type: "info"
    });
  };

  const handleSubmitAllAnswers = (qId) => {
    const text = answers[qId];
    if (!text || text.trim().length < 10) {
      addToast({
        title: "Incomplete Answer",
        message: "Please write a substantive technical answer before submitting.",
        type: "warning"
      });
      return;
    }

    submitAssessmentAnswer(activeAssessment.id, qId, text);
    addToast({
      title: "Technical Answer Submitted",
      message: "Your answer has been sent to the reviewer for evaluation.",
      type: "success"
    });
  };

  return (
    <AppShell pageTitle="Assessment Center">
      <div className="space-y-6 text-left">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-[#F3F5F9]">Technical Assessment Center</h1>
          <p className="text-xs text-[#778397] mt-0.5">
            Respond to technical defense questions from peer reviewers to substantiate your project architecture.
          </p>
        </div>

        {myAssessments.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column: Assessment Selector */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#778397]">
                My Assessments ({myAssessments.length})
              </h3>

              {myAssessments.map(asm => {
                const isSelected = activeAssessment?.id === asm.id;
                const unansweredCount = asm.questions.filter(q => !q.candidateAnswer).length;

                return (
                  <div
                    key={asm.id}
                    onClick={() => {
                      setSelectedAsmId(asm.id);
                      const initial = {};
                      asm.questions.forEach(q => {
                        initial[q.id] = q.candidateAnswer || '';
                      });
                      setAnswers(initial);
                    }}
                    className={`p-4 rounded-xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-[#171C26] border-[#6487FF] shadow-xs'
                        : 'bg-[#11151D] border-[#252C39] hover:border-[#343D4D]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <span className="text-xs font-semibold text-[#F3F5F9] line-clamp-1">
                        {asm.projectTitle}
                      </span>
                      <StatusBadge status={asm.status} />
                    </div>
                    <div className="text-[11px] text-[#A3ADBD]">
                      Reviewer: {asm.reviewerName}
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-[#778397] mt-2 pt-2 border-t border-[#252C39]">
                      <span>{asm.questions.length} Question(s)</span>
                      {unansweredCount > 0 ? (
                        <span className="text-[#E7B96A] font-bold">{unansweredCount} Pending</span>
                      ) : (
                        <span className="text-[#55C99A]">All Answered</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Column: Questions Workspace */}
            {activeAssessment && (
              <div className="lg:col-span-2 space-y-6">
                <div className="p-5 rounded-2xl bg-[#11151D] border border-[#252C39] space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <Badge variant="blue" size="xs">ACTIVE ASSESSMENT</Badge>
                      <h2 className="text-lg font-bold text-[#F3F5F9] mt-1">
                        {activeAssessment.projectTitle}
                      </h2>
                    </div>
                    <StatusBadge status={activeAssessment.status} />
                  </div>
                  <div className="text-xs text-[#A3ADBD] flex items-center gap-2">
                    <span>Assigned Reviewer: <strong>{activeAssessment.reviewerName}</strong></span>
                    {activeAssessment.dueDate && <span>• Due: {activeAssessment.dueDate}</span>}
                  </div>
                </div>

                {/* Question List */}
                <div className="space-y-4">
                  {activeAssessment.questions.map((q, idx) => {
                    const currentAnswer = answers[q.id] || '';
                    const isSubmitted = q.status === 'Submitted' || q.status === 'Reviewed';

                    return (
                      <div
                        key={q.id}
                        className="p-6 rounded-2xl bg-[#11151D] border border-[#252C39] space-y-4 text-left"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="w-6 h-6 rounded-full bg-[#171C26] text-[#6487FF] font-mono text-xs flex items-center justify-center font-bold">
                              {idx + 1}
                            </span>
                            <Badge variant="cyan" size="xs">{q.type}</Badge>
                          </div>
                          <span className={`text-xs font-mono font-medium ${
                            q.status === 'Reviewed' ? 'text-[#55C99A]' :
                            q.status === 'Submitted' ? 'text-[#6487FF]' : 'text-[#E7B96A]'
                          }`}>
                            Status: {q.status}
                          </span>
                        </div>

                        <div>
                          <h3 className="text-sm font-semibold text-[#F3F5F9] leading-relaxed">
                            {q.question}
                          </h3>
                        </div>

                        {/* Reviewer Feedback if already scored */}
                        {q.reviewerFeedback && (
                          <div className="p-3 rounded-xl bg-[#171C26] border border-[#252C39] space-y-1">
                            <div className="text-[10px] uppercase font-bold text-[#55C99A] tracking-wider">
                              Reviewer Evaluation
                            </div>
                            <p className="text-xs text-[#A3ADBD] italic">
                              "{q.reviewerFeedback}"
                            </p>
                          </div>
                        )}

                        {/* Answer Input Area */}
                        <div className="space-y-2">
                          <label className="block text-xs font-medium text-[#A3ADBD]">
                            Your Technical Defense & Explanation
                          </label>
                          <textarea
                            rows={4}
                            value={currentAnswer}
                            onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                            placeholder="Explain the architectural reasoning, trade-offs made, and data structures utilized..."
                            className="w-full bg-[#0D1017] border border-[#252C39] rounded-xl p-3 text-xs text-[#F3F5F9] placeholder-[#778397] focus:border-[#6487FF] outline-none"
                          />
                        </div>

                        <div className="flex items-center justify-between pt-2">
                          <span className="text-[10px] text-[#778397]">
                            Answers persist in client prototype storage.
                          </span>

                          <div className="flex items-center gap-2">
                            <Button
                              variant="ghost"
                              size="xs"
                              icon={Save}
                              onClick={() => handleSaveDraft(q.id)}
                            >
                              Save Draft
                            </Button>
                            <Button
                              variant="primary"
                              size="xs"
                              icon={Send}
                              onClick={() => handleSubmitAllAnswers(q.id)}
                            >
                              Submit Answer
                            </Button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        ) : (
          <EmptyState
            icon={FileCheck2}
            title="No assessments assigned"
            description="When you submit projects, peer reviewers will formulate technical questions to challenge your implementation."
            actionLabel="Submit a Project"
            onAction={() => window.location.href = '#/candidate/projects/new'}
          />
        )}
      </div>
    </AppShell>
  );
}
