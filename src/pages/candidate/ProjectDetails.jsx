import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAppData } from '../../context/AppDataContext';
import { useAuthDemo } from '../../context/AuthDemoContext';
import { useToast } from '../../components/common/Toast';
import { AppShell } from '../../components/layout/AppShell';
import { Button } from '../../components/common/Button';
import { StatusBadge, Badge } from '../../components/common/Badge';
import { ConfirmationModal } from '../../components/common/Modal';
import {
  FolderGit2,
  Globe,
  ExternalLink,
  ArrowLeft,
  CheckCircle2,
  Clock,
  AlertCircle,
  FileText,
  Trash2,
  Send
} from 'lucide-react';
import { Github } from '../../components/common/Icons';

export function ProjectDetails() {
  const { id } = useParams();
  const { projects, submitProject, deleteProject, assessments, reports } = useAppData();
  const { currentRole } = useAuthDemo();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const project = projects.find(p => p.id === id);

  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  if (!project) {
    return (
      <AppShell pageTitle="Project Not Found">
        <div className="p-12 text-center space-y-4">
          <h2 className="text-xl font-bold text-[#F3F5F9]">Project Not Found</h2>
          <p className="text-xs text-[#A3ADBD]">The requested project identifier "{id}" does not exist in prototype storage.</p>
          <Link to="/candidate/projects">
            <Button variant="primary">Return to My Projects</Button>
          </Link>
        </div>
      </AppShell>
    );
  }

  const linkedAssessment = assessments.find(a => a.projectId === project.id);
  const linkedReport = reports.find(r => r.projectId === project.id || r.id === project.reportId);

  const handleSubmitForReview = () => {
    submitProject(project.id);
    addToast({
      title: "Project Submitted",
      message: `'${project.title}' is now queued for reviewer evaluation.`,
      type: "success"
    });
  };

  const handleDeleteDraft = () => {
    deleteProject(project.id);
    addToast({
      title: "Draft Deleted",
      message: `'${project.title}' was deleted.`,
      type: "info"
    });
    navigate('/candidate/projects');
  };

  return (
    <AppShell pageTitle={`Project: ${project.title}`}>
      <div className="max-w-4xl mx-auto space-y-6 text-left">
        {/* Navigation Breadcrumb */}
        <Link
          to={currentRole === 'Reviewer' ? '/reviewer/assignments' : '/candidate/projects'}
          className="inline-flex items-center gap-1.5 text-xs text-[#778397] hover:text-[#F3F5F9] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to projects
        </Link>

        {/* Top Header Card */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#11151D] border border-[#252C39] space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="blue">{project.category}</Badge>
              <StatusBadge status={project.status} />
              <span className="text-xs text-[#778397] font-mono">ID: {project.id}</span>
            </div>

            {/* Actions for draft or report */}
            <div className="flex items-center gap-2">
              {project.status === 'Draft' && (
                <>
                  <Button
                    variant="danger"
                    size="sm"
                    icon={Trash2}
                    onClick={() => setShowDeleteModal(true)}
                  >
                    Delete Draft
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    icon={Send}
                    onClick={() => setShowSubmitModal(true)}
                  >
                    Submit for Review
                  </Button>
                </>
              )}
              {linkedReport && (
                <Link to={`/reports/${linkedReport.id}`}>
                  <Button variant="success" size="sm" iconRight={ExternalLink}>
                    View Verified Report ({linkedReport.totalScore}/30)
                  </Button>
                </Link>
              )}
            </div>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F3F5F9] leading-tight">
            {project.title}
          </h1>

          <div className="flex items-center gap-2 text-xs text-[#A3ADBD]">
            <span>Candidate: <strong>{project.candidateName}</strong></span>
            <span>•</span>
            <span>Submitted: {project.submittedAt || "Draft"}</span>
            {project.updatedAt && (
              <>
                <span>•</span>
                <span>Last Updated: {project.updatedAt}</span>
              </>
            )}
          </div>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-1.5 pt-2">
            {project.technologies.map(t => (
              <span
                key={t}
                className="px-2.5 py-1 text-xs font-mono rounded-md bg-[#171C26] text-[#A3ADBD] border border-[#252C39]"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Links Bar */}
          <div className="pt-4 border-t border-[#252C39] flex flex-wrap items-center gap-4 text-xs">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[#F3F5F9] hover:text-[#6487FF] transition-colors"
              >
                <Github className="w-4 h-4" />
                <span className="font-mono">{project.githubUrl.replace('https://github.com/', '')}</span>
                <ExternalLink className="w-3 h-3 text-[#778397]" />
              </a>
            )}
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[#6487FF] hover:underline transition-colors"
              >
                <Globe className="w-4 h-4" />
                <span>Live Interactive Deployment</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>

        {/* Description Section */}
        <div className="p-6 rounded-2xl bg-[#11151D] border border-[#252C39] space-y-3">
          <h2 className="text-sm font-semibold text-[#F3F5F9] uppercase tracking-wider text-[#778397]">
            Project Description & Architecture
          </h2>
          <p className="text-xs sm:text-sm text-[#A3ADBD] leading-relaxed whitespace-pre-line">
            {project.description}
          </p>
        </div>

        {/* Evidence Links */}
        {project.evidenceLinks && project.evidenceLinks.length > 0 && (
          <div className="p-6 rounded-2xl bg-[#11151D] border border-[#252C39] space-y-4">
            <h2 className="text-sm font-semibold text-[#F3F5F9] uppercase tracking-wider text-[#778397]">
              Supporting Evidence & Verification Logs
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.evidenceLinks.map((ev, i) => (
                <a
                  key={i}
                  href={ev.url}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3.5 rounded-xl bg-[#0D1017] border border-[#252C39] hover:border-[#6487FF]/50 transition-all block group"
                >
                  <div className="flex items-center justify-between text-xs font-semibold text-[#F3F5F9] group-hover:text-[#6487FF]">
                    <span>{ev.label}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#778397]" />
                  </div>
                  <p className="text-[11px] text-[#778397] mt-1">{ev.desc}</p>
                  <span className="text-[10px] font-mono text-[#6487FF] mt-2 block truncate">
                    {ev.url}
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Contribution & Challenges */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-[#11151D] border border-[#252C39] space-y-2">
            <h3 className="text-xs font-semibold text-[#778397] uppercase tracking-wider">
              Individual Contribution
            </h3>
            <p className="text-xs text-[#A3ADBD] leading-relaxed">
              {project.individualContribution || "Candidate reported core architectural implementation and automated test authorship."}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#11151D] border border-[#252C39] space-y-2">
            <h3 className="text-xs font-semibold text-[#778397] uppercase tracking-wider">
              Challenges Overcome
            </h3>
            <p className="text-xs text-[#A3ADBD] leading-relaxed">
              {project.challengesAndSolutions || "Documented mitigation strategies for latency spikes, memory management, and cross-browser consistency."}
            </p>
          </div>
        </div>

        {/* Linked Technical Assessment Questions (if any) */}
        {linkedAssessment && linkedAssessment.questions && linkedAssessment.questions.length > 0 && (
          <div className="p-6 rounded-2xl bg-[#11151D] border border-[#252C39] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#F3F5F9]">
                Technical Assessment Questions ({linkedAssessment.questions.length})
              </h3>
              <Link to={`/candidate/assessments/${linkedAssessment.id}`}>
                <Button size="xs" variant="primary">
                  Open Assessment Center
                </Button>
              </Link>
            </div>

            <div className="space-y-3">
              {linkedAssessment.questions.map(q => (
                <div key={q.id} className="p-4 rounded-xl bg-[#0D1017] border border-[#252C39] space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <Badge variant="cyan" size="xs">{q.type}</Badge>
                    <span className="font-mono text-[#778397]">{q.status}</span>
                  </div>
                  <h4 className="font-semibold text-xs text-[#F3F5F9]">{q.question}</h4>
                  {q.candidateAnswer ? (
                    <p className="text-xs text-[#A3ADBD] bg-[#11151D] p-2.5 rounded-lg border border-[#252C39]">
                      <strong>Candidate Answer:</strong> {q.candidateAnswer}
                    </p>
                  ) : (
                    <p className="text-xs text-[#E7B96A] italic">
                      Pending candidate answer.
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Confirmation Modals */}
        <ConfirmationModal
          isOpen={showSubmitModal}
          onClose={() => setShowSubmitModal(false)}
          onConfirm={handleSubmitForReview}
          title="Submit Project for Review?"
          message="Once submitted, the project will enter the peer reviewer evaluation queue. Reviewers will inspect your code and score the 6-factor rubric."
          confirmLabel="Submit Project"
          confirmVariant="primary"
        />

        <ConfirmationModal
          isOpen={showDeleteModal}
          onClose={() => setShowDeleteModal(false)}
          onConfirm={handleDeleteDraft}
          title="Delete Draft?"
          message="Are you sure you want to delete this draft project? This cannot be undone."
          confirmLabel="Delete"
          confirmVariant="danger"
        />
      </div>
    </AppShell>
  );
}
