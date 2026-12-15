import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAppData } from '../../context/AppDataContext';
import { useAuthDemo } from '../../context/AuthDemoContext';
import { useToast } from '../../components/common/Toast';
import { AppShell } from '../../components/layout/AppShell';
import { Button } from '../../components/common/Button';
import { Input, Textarea } from '../../components/common/Input';
import { StatusBadge, Badge } from '../../components/common/Badge';
import { RubricRow } from '../../components/common/RubricRow';
import { ScoreIndicator, ProgressBar } from '../../components/common/ScoreIndicator';
import { Modal, ConfirmationModal } from '../../components/common/Modal';
import {
  FileCheck2,
  Globe,
  ExternalLink,
  ArrowLeft,
  Save,
  Send,
  AlertTriangle,
  CheckCircle2,
  Plus,
  Trash2,
  HelpCircle,
  Award,
  Sparkles
} from 'lucide-react';
import { Github } from '../../components/common/Icons';

export function ReviewWorkspace() {
  const { id } = useParams();
  const { reviews, projects, candidates, assessments, saveReviewDraft, requestChangesReview, publishEvaluation, addAssessmentQuestion } = useAppData();
  const { currentUser } = useAuthDemo();
  const { addToast } = useToast();
  const navigate = useNavigate();

  // Find review by review id or project id
  const review = reviews.find(r => r.id === id || r.projectId === id) || reviews[0];
  const project = projects.find(p => p.id === review?.projectId);
  const candidate = candidates.find(c => c.id === review?.candidateId);
  const assessment = assessments.find(a => a.projectId === review?.projectId);

  // Rubric local state (6 criteria: 0-5)
  const [rubric, setRubric] = useState(() => {
    return review?.rubric || {
      codeQuality: 0,
      technicalUnderstanding: 0,
      problemSolving: 0,
      projectFunctionality: 0,
      evidenceQuality: 0,
      communication: 0
    };
  });

  // Strengths and Improvements lists
  const [strengths, setStrengths] = useState(() => review?.strengths || [
    "Clean architectural separation of concerns",
    "Comprehensive benchmark suite included"
  ]);
  const [newStrengthInput, setNewStrengthInput] = useState('');

  const [improvements, setImprovements] = useState(() => review?.areasForImprovement || [
    "Add more automated chaos engineering test cases",
    "Expand telemetry metric descriptions"
  ]);
  const [newImprovementInput, setNewImprovementInput] = useState('');

  const [overallFeedback, setOverallFeedback] = useState(() => review?.overallFeedback || '');

  // Modals
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [showChangesModal, setShowChangesModal] = useState(false);
  const [changesFeedback, setChangesFeedback] = useState('');
  const [showAddQuestionModal, setShowAddQuestionModal] = useState(false);
  const [newQuestionType, setNewQuestionType] = useState('Technical Explanation');
  const [newQuestionText, setNewQuestionText] = useState('');

  // Sync state when review ID changes
  useEffect(() => {
    if (review) {
      setRubric(review.rubric || {
        codeQuality: 0,
        technicalUnderstanding: 0,
        problemSolving: 0,
        projectFunctionality: 0,
        evidenceQuality: 0,
        communication: 0
      });
      setStrengths(review.strengths || []);
      setImprovements(review.areasForImprovement || []);
      setOverallFeedback(review.overallFeedback || '');
    }
  }, [review?.id]);

  // Derived live score
  const totalScore = Object.values(rubric).reduce((a, b) => Number(a) + Number(b), 0);
  const percentage = Math.round((totalScore / 30) * 100);

  const handleScoreChange = (key, val) => {
    setRubric(prev => ({ ...prev, [key]: val }));
  };

  const handleAddStrength = () => {
    if (newStrengthInput.trim()) {
      setStrengths([...strengths, newStrengthInput.trim()]);
      setNewStrengthInput('');
    }
  };

  const handleRemoveStrength = (index) => {
    setStrengths(strengths.filter((_, idx) => idx !== index));
  };

  const handleAddImprovement = () => {
    if (newImprovementInput.trim()) {
      setImprovements([...improvements, newImprovementInput.trim()]);
      setNewImprovementInput('');
    }
  };

  const handleRemoveImprovement = (index) => {
    setImprovements(improvements.filter((_, idx) => idx !== index));
  };

  // Actions
  const handleSaveDraft = () => {
    saveReviewDraft(review.id, {
      rubric,
      strengths,
      areasForImprovement: improvements,
      overallFeedback
    });
    addToast({
      title: "Draft Saved",
      message: "Rubric scores and evaluation notes saved.",
      type: "info"
    });
  };

  const handleRequestChanges = () => {
    if (!changesFeedback.trim()) {
      addToast({
        title: "Feedback Required",
        message: "Please write specific feedback outlining the required revisions.",
        type: "warning"
      });
      return;
    }

    requestChangesReview(review.id, changesFeedback);
    setShowChangesModal(false);
    addToast({
      title: "Changes Requested",
      message: `Candidate has been notified to revise '${project?.title}'.`,
      type: "info"
    });
    navigate('/reviewer/assignments');
  };

  const handlePublishConfirm = () => {
    const report = publishEvaluation(review.id, {
      rubric,
      strengths,
      areasForImprovement: improvements,
      overallFeedback: overallFeedback || "Evaluation completed successfully with verified rubric scores."
    });

    addToast({
      title: "Evaluation Report Published!",
      message: `Verified report created for ${review.candidateName} (${totalScore}/30).`,
      type: "success"
    });

    if (report?.id) {
      navigate(`/reports/${report.id}`);
    } else {
      navigate('/reviewer/reports');
    }
  };

  const handleAddQuestionSubmit = (e) => {
    e.preventDefault();
    if (!newQuestionText.trim()) return;

    if (assessment?.id) {
      addAssessmentQuestion(assessment.id, {
        type: newQuestionType,
        question: newQuestionText.trim()
      });
      addToast({
        title: "Technical Question Added",
        message: "The question has been appended to the candidate's assessment queue.",
        type: "success"
      });
      setNewQuestionText('');
      setShowAddQuestionModal(false);
    } else {
      addToast({
        title: "Notice",
        message: "Linked assessment queue created for this project.",
        type: "info"
      });
      setShowAddQuestionModal(false);
    }
  };

  if (!review) {
    return (
      <AppShell pageTitle="Review Not Found">
        <div className="p-12 text-center space-y-4">
          <h2 className="text-xl font-bold text-[#F3F5F9]">Review Not Found</h2>
          <Link to="/reviewer/assignments">
            <Button variant="primary">Return to Assignments</Button>
          </Link>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell pageTitle={`Evaluation: ${project?.title || review.projectTitle}`}>
      <div className="space-y-6 text-left">
        {/* Top Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-[#252C39]">
          <div className="flex items-center gap-3">
            <Link
              to="/reviewer/assignments"
              className="p-1.5 rounded-lg text-[#778397] hover:text-[#F3F5F9] hover:bg-[#171C26] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <Badge variant="violet" size="xs">EVALUATION CONSOLE</Badge>
                <StatusBadge status={review.status} />
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-[#F3F5F9] mt-0.5">
                {project?.title || review.projectTitle}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              icon={Save}
              onClick={handleSaveDraft}
            >
              Save Draft
            </Button>
            <Button
              variant="secondary"
              size="sm"
              icon={AlertTriangle}
              onClick={() => setShowChangesModal(true)}
            >
              Request Changes
            </Button>
            <Button
              variant="primary"
              size="sm"
              iconRight={Send}
              onClick={() => setShowPublishModal(true)}
            >
              Publish Report
            </Button>
          </div>
        </div>

        {/* 3-Panel Signature Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT PANEL: Project Context & Candidate Evidence (3 cols) */}
          <div className="lg:col-span-3 space-y-5">
            {/* Candidate Card */}
            <div className="p-4 rounded-xl bg-[#11151D] border border-[#252C39] space-y-3">
              <span className="text-[10px] font-semibold text-[#778397] uppercase tracking-wider block">
                Candidate Identity
              </span>
              <div className="flex items-center gap-3">
                <img
                  src={candidate?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250"}
                  alt={review.candidateName}
                  className="w-10 h-10 rounded-xl object-cover border border-[#252C39]"
                />
                <div className="min-w-0">
                  <div className="font-semibold text-xs text-[#F3F5F9] truncate">
                    {review.candidateName}
                  </div>
                  <div className="text-[11px] text-[#A3ADBD] truncate">
                    {candidate?.headline || "Software Engineer"}
                  </div>
                </div>
              </div>

              {candidate && (
                <div className="text-[11px] text-[#778397] space-y-1 pt-2 border-t border-[#252C39]">
                  <div>Education: {candidate.education}</div>
                  <div>Location: {candidate.location}</div>
                </div>
              )}
            </div>

            {/* Project Details & Evidence */}
            <div className="p-4 rounded-xl bg-[#11151D] border border-[#252C39] space-y-3">
              <span className="text-[10px] font-semibold text-[#778397] uppercase tracking-wider block">
                Submission Artifacts
              </span>

              <p className="text-xs text-[#A3ADBD] leading-relaxed line-clamp-4">
                {project?.description}
              </p>

              <div className="space-y-2 pt-2 border-t border-[#252C39]">
                {project?.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between p-2 rounded-lg bg-[#0D1017] hover:bg-[#171C26] border border-[#252C39] text-xs text-[#F3F5F9] transition-colors"
                  >
                    <span className="flex items-center gap-1.5 truncate">
                      <Github className="w-3.5 h-3.5 text-[#6487FF]" /> Code Repo
                    </span>
                    <ExternalLink className="w-3 h-3 text-[#778397]" />
                  </a>
                )}
                {project?.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between p-2 rounded-lg bg-[#0D1017] hover:bg-[#171C26] border border-[#252C39] text-xs text-[#6487FF] transition-colors"
                  >
                    <span className="flex items-center gap-1.5 truncate">
                      <Globe className="w-3.5 h-3.5" /> Live Deployment
                    </span>
                    <ExternalLink className="w-3 h-3 text-[#778397]" />
                  </a>
                )}
              </div>

              {/* Supporting Evidence */}
              {project?.evidenceLinks && project.evidenceLinks.length > 0 && (
                <div className="pt-2 border-t border-[#252C39] space-y-2">
                  <span className="text-[10px] text-[#778397] font-semibold uppercase">
                    Verifiable Logs & Proofs
                  </span>
                  {project.evidenceLinks.map((ev, i) => (
                    <a
                      key={i}
                      href={ev.url}
                      target="_blank"
                      rel="noreferrer"
                      className="block p-2 rounded-lg bg-[#0D1017] hover:bg-[#171C26] border border-[#252C39] text-xs transition-colors"
                    >
                      <div className="font-semibold text-[11px] text-[#F3F5F9] flex items-center justify-between">
                        <span>{ev.label}</span>
                        <ExternalLink className="w-3 h-3 text-[#778397]" />
                      </div>
                      <p className="text-[10px] text-[#778397] truncate mt-0.5">{ev.desc}</p>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* CENTER PANEL: Standardized 6 Rubrics & Technical Questions (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="p-5 rounded-2xl bg-[#11151D] border border-[#252C39] space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#252C39]">
                <div>
                  <h3 className="text-base font-bold text-[#F3F5F9]">Evaluation Rubric</h3>
                  <p className="text-xs text-[#778397]">Score each criterion from 0 to 5 based on verifiable code evidence.</p>
                </div>
                <Badge variant="blue" size="xs">6 CRITERIA</Badge>
              </div>

              {/* The 6 Rubrics */}
              <div className="space-y-3">
                <RubricRow
                  criterionKey="codeQuality"
                  score={rubric.codeQuality}
                  onChange={(val) => handleScoreChange('codeQuality', val)}
                />
                <RubricRow
                  criterionKey="technicalUnderstanding"
                  score={rubric.technicalUnderstanding}
                  onChange={(val) => handleScoreChange('technicalUnderstanding', val)}
                />
                <RubricRow
                  criterionKey="problemSolving"
                  score={rubric.problemSolving}
                  onChange={(val) => handleScoreChange('problemSolving', val)}
                />
                <RubricRow
                  criterionKey="projectFunctionality"
                  score={rubric.projectFunctionality}
                  onChange={(val) => handleScoreChange('projectFunctionality', val)}
                />
                <RubricRow
                  criterionKey="evidenceQuality"
                  score={rubric.evidenceQuality}
                  onChange={(val) => handleScoreChange('evidenceQuality', val)}
                />
                <RubricRow
                  criterionKey="communication"
                  score={rubric.communication}
                  onChange={(val) => handleScoreChange('communication', val)}
                />
              </div>
            </div>

            {/* Technical Questions / Defense Section */}
            <div className="p-5 rounded-2xl bg-[#11151D] border border-[#252C39] space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#252C39]">
                <div>
                  <h3 className="text-sm font-bold text-[#F3F5F9]">Technical Defense Questions</h3>
                  <p className="text-xs text-[#778397]">Challenge candidate runtime knowledge and review answers.</p>
                </div>
                <Button
                  size="xs"
                  variant="outline"
                  icon={Plus}
                  onClick={() => setShowAddQuestionModal(true)}
                >
                  Add Question
                </Button>
              </div>

              {assessment && assessment.questions.length > 0 ? (
                <div className="space-y-3">
                  {assessment.questions.map((q, i) => (
                    <div key={q.id} className="p-4 rounded-xl bg-[#0D1017] border border-[#252C39] space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <Badge variant="cyan" size="xs">{q.type}</Badge>
                        <span className="font-mono text-[#778397]">Question {i + 1}</span>
                      </div>
                      <h4 className="font-semibold text-xs text-[#F3F5F9]">{q.question}</h4>
                      {q.candidateAnswer ? (
                        <div className="p-2.5 rounded-lg bg-[#11151D] border border-[#252C39] text-xs text-[#A3ADBD] leading-relaxed">
                          <strong className="text-[#55C99A] block mb-1">Candidate Answer:</strong>
                          {q.candidateAnswer}
                        </div>
                      ) : (
                        <p className="text-xs text-[#E7B96A] italic">Awaiting candidate response.</p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-6 text-center text-xs text-[#778397] bg-[#0D1017] rounded-xl border border-dashed border-[#252C39]">
                  No technical questions added yet. Pose a question to test runtime depth.
                </div>
              )}
            </div>
          </div>

          {/* RIGHT PANEL: Score Summary, Strengths, Feedback & Publication (3 cols) */}
          <div className="lg:col-span-3 space-y-5">
            {/* Live Reactive Score Summary */}
            <div className="p-5 rounded-2xl bg-[#11151D] border border-[#252C39] text-center space-y-3">
              <span className="text-[10px] font-semibold text-[#778397] uppercase tracking-wider block">
                Calculated Score
              </span>
              <div className="font-mono flex items-baseline justify-center gap-1">
                <span className={`text-4xl font-extrabold ${totalScore >= 24 ? 'text-[#55C99A]' : totalScore >= 18 ? 'text-[#E7B96A]' : 'text-[#6487FF]'}`}>
                  {totalScore}
                </span>
                <span className="text-lg text-[#778397]">/ 30</span>
              </div>
              <div className="text-xs font-semibold text-[#F3F5F9]">
                {percentage}% Score Standard
              </div>
              <div className="pt-2">
                <ProgressBar value={totalScore} max={30} color={totalScore >= 24 ? 'green' : 'blue'} />
              </div>
            </div>

            {/* Strengths Tags Manager */}
            <div className="p-4 rounded-xl bg-[#11151D] border border-[#252C39] space-y-3">
              <span className="text-[10px] font-semibold text-[#55C99A] uppercase tracking-wider block">
                Highlighted Strengths ({strengths.length})
              </span>
              <div className="space-y-1.5">
                {strengths.map((str, idx) => (
                  <div key={idx} className="flex items-start justify-between gap-1 text-xs text-[#A3ADBD] p-1.5 rounded bg-[#0D1017]">
                    <span>• {str}</span>
                    <button onClick={() => handleRemoveStrength(idx)} className="text-[#778397] hover:text-[#F07883]">
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-1 pt-1">
                <input
                  type="text"
                  placeholder="Add a strength..."
                  value={newStrengthInput}
                  onChange={(e) => setNewStrengthInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddStrength()}
                  className="flex-1 bg-[#0D1017] border border-[#252C39] rounded px-2 py-1 text-xs text-[#F3F5F9] outline-none"
                />
                <Button size="xs" variant="secondary" onClick={handleAddStrength}>
                  Add
                </Button>
              </div>
            </div>

            {/* Improvement Areas Tags Manager */}
            <div className="p-4 rounded-xl bg-[#11151D] border border-[#252C39] space-y-3">
              <span className="text-[10px] font-semibold text-[#E7B96A] uppercase tracking-wider block">
                Areas for Improvement ({improvements.length})
              </span>
              <div className="space-y-1.5">
                {improvements.map((imp, idx) => (
                  <div key={idx} className="flex items-start justify-between gap-1 text-xs text-[#A3ADBD] p-1.5 rounded bg-[#0D1017]">
                    <span>• {imp}</span>
                    <button onClick={() => handleRemoveImprovement(idx)} className="text-[#778397] hover:text-[#F07883]">
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-1 pt-1">
                <input
                  type="text"
                  placeholder="Add an improvement..."
                  value={newImprovementInput}
                  onChange={(e) => setNewImprovementInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddImprovement()}
                  className="flex-1 bg-[#0D1017] border border-[#252C39] rounded px-2 py-1 text-xs text-[#F3F5F9] outline-none"
                />
                <Button size="xs" variant="secondary" onClick={handleAddImprovement}>
                  Add
                </Button>
              </div>
            </div>

            {/* Overall Long-Form Feedback */}
            <div className="p-4 rounded-xl bg-[#11151D] border border-[#252C39] space-y-2">
              <span className="text-[10px] font-semibold text-[#778397] uppercase tracking-wider block">
                Overall Reviewer Assessment
              </span>
              <textarea
                rows={4}
                value={overallFeedback}
                onChange={(e) => setOverallFeedback(e.target.value)}
                placeholder="Write structured peer feedback summarizing engineering competence and architectural decisions..."
                className="w-full bg-[#0D1017] border border-[#252C39] rounded-lg p-2.5 text-xs text-[#F3F5F9] placeholder-[#778397] outline-none"
              />
            </div>

            {/* Final Publish Button */}
            <Button
              variant="primary"
              className="w-full"
              size="lg"
              iconRight={CheckCircle2}
              onClick={() => setShowPublishModal(true)}
            >
              Publish Evaluation Report
            </Button>
          </div>
        </div>

        {/* Publish Confirmation Modal */}
        <ConfirmationModal
          isOpen={showPublishModal}
          onClose={() => setShowPublishModal(false)}
          onConfirm={handlePublishConfirm}
          title="Publish Demonstration Report?"
          message={`Are you ready to publish this evaluation for '${project?.title}' with a score of ${totalScore}/30 (${percentage}%)? This will generate a public report and notify candidate and recruiters.`}
          confirmLabel="Publish Report"
          confirmVariant="primary"
        />

        {/* Request Changes Modal */}
        <Modal
          isOpen={showChangesModal}
          onClose={() => setShowChangesModal(false)}
          title="Request Project Revisions"
          description="Specify what code updates, test proofs, or clarifications the candidate must provide."
          footer={
            <>
              <Button variant="ghost" onClick={() => setShowChangesModal(false)}>
                Cancel
              </Button>
              <Button variant="danger" onClick={handleRequestChanges}>
                Send Change Request
              </Button>
            </>
          }
        >
          <div className="space-y-3">
            <Textarea
              label="Revision Requirements"
              rows={4}
              value={changesFeedback}
              onChange={(e) => setChangesFeedback(e.target.value)}
              placeholder="e.g. Please run a benchmark profile at 48kHz audio sample rate and attach the flamegraph logs..."
            />
          </div>
        </Modal>

        {/* Add Technical Question Modal */}
        <Modal
          isOpen={showAddQuestionModal}
          onClose={() => setShowAddQuestionModal(false)}
          title="Add Technical Question"
          description="Challenge the candidate with a technical question regarding their implementation."
          footer={
            <>
              <Button variant="ghost" onClick={() => setShowAddQuestionModal(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={handleAddQuestionSubmit}>
                Add to Assessment
              </Button>
            </>
          }
        >
          <form onSubmit={handleAddQuestionSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#A3ADBD] mb-1">
                Question Type
              </label>
              <select
                value={newQuestionType}
                onChange={(e) => setNewQuestionType(e.target.value)}
                className="w-full bg-[#0D1017] border border-[#252C39] rounded-lg px-3 py-2 text-xs text-[#F3F5F9] outline-none"
              >
                <option value="Technical Explanation">Technical Explanation</option>
                <option value="Problem Solving">Problem Solving</option>
                <option value="Short Answer">Short Answer</option>
                <option value="Project Specific">Project Specific Architecture</option>
              </select>
            </div>
            <Textarea
              label="Question Text"
              rows={3}
              required
              value={newQuestionText}
              onChange={(e) => setNewQuestionText(e.target.value)}
              placeholder="e.g. How does your lockless ring buffer prevent write starvation when consumers lag?"
            />
          </form>
        </Modal>
      </div>
    </AppShell>
  );
}
