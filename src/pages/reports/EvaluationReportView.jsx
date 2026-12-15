import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAppData } from '../../context/AppDataContext';
import { useAuthDemo } from '../../context/AuthDemoContext';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { DemoNoticeBanner } from '../../components/common/DemoNoticeBanner';
import { Button } from '../../components/common/Button';
import { Badge, StatusBadge } from '../../components/common/Badge';
import { ScoreIndicator, ProgressBar } from '../../components/common/ScoreIndicator';
import { RUBRIC_CRITERIA_INFO } from '../../components/common/RubricRow';
import {
  Shield,
  Printer,
  Globe,
  ExternalLink,
  ArrowLeft,
  CheckCircle2,
  Award,
  HelpCircle,
  AlertCircle
} from 'lucide-react';
import { Github } from '../../components/common/Icons';

export function EvaluationReportView() {
  const { id } = useParams();
  const { reports, projects, candidates } = useAppData();
  const { currentRole } = useAuthDemo();
  const navigate = useNavigate();

  const report = reports.find(r => r.id === id) || reports[0];
  const project = projects.find(p => p.id === report?.projectId);
  const candidate = candidates.find(c => c.id === report?.candidateId);

  const handlePrint = () => {
    window.print();
  };

  if (!report) {
    return (
      <div className="min-h-screen bg-[#090B10] text-[#F3F5F9] flex flex-col justify-center items-center p-6">
        <h1 className="text-xl font-bold">Report Not Found</h1>
        <Link to="/" className="mt-4">
          <Button variant="primary">Return to Homepage</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090B10] text-[#F3F5F9] flex flex-col selection:bg-[#6487FF]/30">
      <DemoNoticeBanner />
      <Navbar />

      <main className="flex-1 py-10 max-w-4xl mx-auto px-4 sm:px-6 w-full text-left space-y-6">
        {/* Navigation & Print Actions (Hidden on Print) */}
        <div className="flex items-center justify-between no-print">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-1.5 text-xs text-[#778397] hover:text-[#F3F5F9] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back
          </button>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              icon={Printer}
              onClick={handlePrint}
            >
              Print Evaluation Document
            </Button>
            <Link to={`/candidates/${report.candidateId}`}>
              <Button variant="primary" size="sm" iconRight={ExternalLink}>
                Candidate Profile
              </Button>
            </Link>
          </div>
        </div>

        {/* PRINTABLE REPORT DOCUMENT CONTAINER */}
        <div className="report-container bg-[#11151D] border border-[#252C39] rounded-2xl p-6 sm:p-10 shadow-2xl space-y-8 relative overflow-hidden">
          {/* Document Header */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-6 border-b border-[#252C39]">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-[#6487FF] flex items-center justify-center text-white">
                  <Shield className="w-3.5 h-3.5 fill-white/20" />
                </div>
                <span className="font-bold text-sm tracking-tight text-[#F3F5F9] font-mono">
                  SkillProof Verified Report
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[#55C99A]/15 text-[#55C99A] text-[10px] font-mono font-bold border border-[#55C99A]/30">
                  OFFICIAL PUBLICATION
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F3F5F9] tracking-tight">
                {report.projectTitle}
              </h1>
              <p className="text-xs text-[#778397] font-mono">
                Report Identifier: {report.id} • Published: {report.publishedAt}
              </p>
            </div>

            {/* Score Pill / Stamp */}
            <div className="shrink-0 p-4 rounded-xl bg-[#0D1017] border border-[#343D4D] text-center min-w-[140px]">
              <span className="text-[10px] font-semibold text-[#778397] uppercase tracking-wider block">
                Total Score
              </span>
              <div className="font-mono text-3xl font-extrabold text-[#55C99A] mt-0.5">
                {report.totalScore} <span className="text-sm text-[#778397]">/ 30</span>
              </div>
              <span className="text-xs font-bold text-[#A3ADBD] block mt-0.5">
                {report.percentage}% Standard
              </span>
            </div>
          </div>

          {/* Candidate & Reviewer Meta Strip */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 rounded-xl bg-[#0D1017] border border-[#252C39] text-xs">
            <div>
              <span className="text-[#778397] font-semibold uppercase text-[10px] tracking-wider block mb-1">
                Demonstrating Candidate
              </span>
              <div className="flex items-center gap-2.5">
                <img
                  src={candidate?.avatar || report.candidateAvatar}
                  alt={report.candidateName}
                  className="w-8 h-8 rounded-lg object-cover border border-[#252C39]"
                />
                <div>
                  <div className="font-bold text-[#F3F5F9]">{report.candidateName}</div>
                  <div className="text-[11px] text-[#A3ADBD]">{candidate?.headline || report.candidateHeadline}</div>
                </div>
              </div>
            </div>

            <div>
              <span className="text-[#778397] font-semibold uppercase text-[10px] tracking-wider block mb-1">
                Evaluating Peer Reviewer
              </span>
              <div>
                <div className="font-bold text-[#F3F5F9]">{report.reviewerName}</div>
                <div className="text-[11px] text-[#A3ADBD]">{report.reviewerTitle}</div>
              </div>
            </div>
          </div>

          {/* Project Summary & Evidence Links */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-[#778397] uppercase tracking-wider">
              Project Description & Artifacts
            </h3>
            <p className="text-xs sm:text-sm text-[#A3ADBD] leading-relaxed">
              {report.projectDescription}
            </p>

            <div className="flex flex-wrap gap-1.5 pt-2">
              {report.technologies.map(t => (
                <span key={t} className="px-2 py-0.5 text-xs font-mono rounded bg-[#171C26] text-[#A3ADBD] border border-[#252C39]">
                  {t}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs pt-3 text-[#6487FF]">
              {report.githubUrl && (
                <a href={report.githubUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:underline">
                  <Github className="w-3.5 h-3.5 text-[#F3F5F9]" />
                  <span>GitHub Repository</span>
                  <ExternalLink className="w-3 h-3 text-[#778397]" />
                </a>
              )}
              {report.liveDemoUrl && (
                <a href={report.liveDemoUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:underline">
                  <Globe className="w-3.5 h-3.5" />
                  <span>Live Interactive Deployment</span>
                  <ExternalLink className="w-3 h-3 text-[#778397]" />
                </a>
              )}
            </div>
          </div>

          {/* Standardized Rubric Breakdown */}
          <div className="space-y-4 pt-4 border-t border-[#252C39]">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#F3F5F9] uppercase tracking-wider">
                Six-Dimension Rubric Evaluation
              </h3>
              <span className="text-xs font-mono text-[#778397]">Scored 0–5 by Reviewer</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(report.rubric || {}).map(([key, score]) => {
                const info = RUBRIC_CRITERIA_INFO[key] || { title: key, desc: '' };
                const pct = (score / 5) * 100;

                return (
                  <div key={key} className="p-4 rounded-xl bg-[#0D1017] border border-[#252C39] space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-semibold text-[#F3F5F9]">{info.title}</span>
                      <span className="font-mono font-bold text-[#55C99A]">{score} / 5</span>
                    </div>
                    <div className="w-full bg-[#171C26] h-1.5 rounded-full overflow-hidden">
                      <div className="bg-[#6487FF] h-full rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                    <p className="text-[10px] text-[#778397] line-clamp-2">{info.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Strengths & Improvement Areas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#252C39]">
            {/* Strengths */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-[#55C99A] uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> Validated Strengths
              </h3>
              <ul className="space-y-2 text-xs text-[#A3ADBD]">
                {report.strengths.map((str, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#55C99A] mt-1.5 shrink-0" />
                    <span className="leading-relaxed">{str}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Areas for Improvement */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-[#E7B96A] uppercase tracking-wider flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4" /> Areas for Improvement
              </h3>
              <ul className="space-y-2 text-xs text-[#A3ADBD]">
                {report.areasForImprovement.map((imp, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E7B96A] mt-1.5 shrink-0" />
                    <span className="leading-relaxed">{imp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Technical Defense Questions & Answers */}
          {report.questionsAndAnswers && report.questionsAndAnswers.length > 0 && (
            <div className="space-y-4 pt-4 border-t border-[#252C39]">
              <h3 className="text-sm font-bold text-[#F3F5F9] uppercase tracking-wider flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#6487FF]" />
                Technical Questions & Defense Transcript
              </h3>

              <div className="space-y-4">
                {report.questionsAndAnswers.map((qa, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-[#0D1017] border border-[#252C39] space-y-2">
                    <div className="text-xs font-semibold text-[#F3F5F9]">
                      Q{idx + 1}: {qa.question}
                    </div>
                    <div className="text-xs text-[#A3ADBD] p-3 rounded-lg bg-[#11151D] border border-[#252C39] leading-relaxed">
                      <strong className="text-[#55C99A] block mb-1">Candidate Answer:</strong>
                      {qa.answer}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Long-Form Reviewer Feedback */}
          <div className="pt-4 border-t border-[#252C39] space-y-2">
            <h3 className="text-xs font-bold text-[#778397] uppercase tracking-wider">
              Reviewer Narrative Assessment
            </h3>
            <blockquote className="p-4 rounded-xl bg-[#0D1017] border border-[#252C39] text-xs sm:text-sm text-[#F3F5F9] italic leading-relaxed">
              "{report.overallFeedback}"
            </blockquote>
          </div>

          {/* Audit Verification Stamp */}
          <div className="pt-6 border-t border-[#252C39] flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] text-[#778397] font-mono">
            <span>Verified through SkillProof Evidence OS Protocol</span>
            <span>Digital Audit Hash: #SP-{report.id.toUpperCase()}-VERIFIED</span>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
