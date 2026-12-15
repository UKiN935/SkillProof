import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppData } from '../../context/AppDataContext';
import { useAuthDemo } from '../../context/AuthDemoContext';
import { AppShell } from '../../components/layout/AppShell';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { DemoNoticeBanner } from '../../components/common/DemoNoticeBanner';
import { Button } from '../../components/common/Button';
import { Badge, StatusBadge } from '../../components/common/Badge';
import { ScoreIndicator, ProgressBar } from '../../components/common/ScoreIndicator';
import {
  User,
  Globe,
  MapPin,
  GraduationCap,
  Bookmark,
  BookmarkCheck,
  GitCompare,
  ExternalLink,
  Award,
  CheckCircle2,
  FolderGit2,
  FileText,
  ArrowLeft
} from 'lucide-react';
import { Github } from '../../components/common/Icons';

export function CandidatePublicProfile() {
  const { id } = useParams();
  const { currentRole } = useAuthDemo();
  const {
    candidates,
    projects,
    reports,
    savedCandidateIds,
    toggleSaveCandidate,
    compareCandidateIds,
    addToCompare
  } = useAppData();

  const candidate = candidates.find(c => c.id === id) || candidates[0];
  const candidateProjects = projects.filter(p => p.candidateId === candidate.id && p.status !== 'Draft');
  const candidateReports = reports.filter(r => r.candidateId === candidate.id && r.isPublic);

  const isSaved = savedCandidateIds.includes(candidate.id);
  const isInCompare = compareCandidateIds.includes(candidate.id);

  const content = (
    <div className="max-w-5xl mx-auto space-y-8 text-left">
      {/* Back button */}
      <Link
        to="/candidates"
        className="inline-flex items-center gap-1.5 text-xs text-[#778397] hover:text-[#F3F5F9] transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Candidate Directory
      </Link>

      {/* Main Candidate Hero Card */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[#11151D] border border-[#252C39] relative">
        <div className="flex flex-col sm:flex-row items-start justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <img
              src={candidate.avatar}
              alt={candidate.name}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border border-[#343D4D] shadow-lg"
            />
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-2xl font-bold text-[#F3F5F9]">{candidate.name}</h1>
                <span className="px-2 py-0.5 rounded-full bg-[#55C99A]/15 text-[#55C99A] text-xs font-mono font-bold border border-[#55C99A]/30">
                  Verified Candidate
                </span>
              </div>
              <p className="text-sm text-[#6487FF] font-medium">{candidate.headline}</p>
              <div className="flex flex-wrap items-center gap-4 text-xs text-[#778397] pt-1">
                {candidate.location && (
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> {candidate.location}
                  </span>
                )}
                {candidate.education && (
                  <span className="flex items-center gap-1">
                    <GraduationCap className="w-3.5 h-3.5" /> {candidate.education}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 self-stretch sm:self-auto">
            <Button
              variant={isSaved ? "secondary" : "outline"}
              size="sm"
              icon={isSaved ? BookmarkCheck : Bookmark}
              onClick={() => toggleSaveCandidate(candidate.id)}
            >
              {isSaved ? "Saved" : "Save Candidate"}
            </Button>
            <Button
              variant={isInCompare ? "secondary" : "primary"}
              size="sm"
              icon={GitCompare}
              onClick={() => addToCompare(candidate.id)}
            >
              {isInCompare ? "In Comparison" : "Compare"}
            </Button>
          </div>
        </div>

        {/* Biography */}
        <div className="mt-6 pt-6 border-t border-[#252C39]">
          <h3 className="text-xs font-semibold text-[#778397] uppercase tracking-wider mb-2">
            Engineering Background
          </h3>
          <p className="text-xs sm:text-sm text-[#A3ADBD] leading-relaxed max-w-3xl">
            {candidate.bio}
          </p>
        </div>

        {/* Skills & Links */}
        <div className="mt-6 pt-6 border-t border-[#252C39] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {candidate.skills.map(s => (
              <span
                key={s}
                className="px-2.5 py-1 text-xs font-mono rounded-md bg-[#171C26] text-[#A3ADBD] border border-[#252C39]"
              >
                {s}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3 text-xs text-[#778397]">
            {candidate.githubUrl && (
              <a
                href={candidate.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-[#A3ADBD] hover:text-[#F3F5F9] transition-colors"
              >
                <Github className="w-4 h-4" /> GitHub
              </a>
            )}
            {candidate.portfolioUrl && (
              <a
                href={candidate.portfolioUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-[#6487FF] hover:underline transition-colors"
              >
                <Globe className="w-4 h-4" /> Portfolio
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Verified Peer Evaluation Reports */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#F3F5F9] flex items-center gap-2">
              <Award className="w-5 h-5 text-[#55C99A]" />
              Verified Demonstration Reports ({candidateReports.length})
            </h2>
            <p className="text-xs text-[#778397]">
              Peer evaluation rubrics scored by senior engineers across 6 dimensions
            </p>
          </div>
        </div>

        {candidateReports.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {candidateReports.map(rep => (
              <div
                key={rep.id}
                className="p-6 rounded-2xl bg-[#11151D] border border-[#55C99A]/30 space-y-4 text-left"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#55C99A] font-mono font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> Verified Report
                  </span>
                  <ScoreIndicator score={rep.totalScore} maxScore={30} />
                </div>

                <h3 className="font-bold text-base text-[#F3F5F9]">{rep.projectTitle}</h3>
                <p className="text-xs text-[#A3ADBD] italic line-clamp-3">
                  "{rep.overallFeedback}"
                </p>

                {/* Rubric mini bars */}
                <div className="space-y-1.5 pt-2 border-t border-[#252C39] text-xs">
                  {Object.entries(rep.rubric || {}).map(([key, val]) => (
                    <div key={key} className="flex justify-between items-center text-[11px]">
                      <span className="text-[#778397] capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                      <span className="font-mono text-[#F3F5F9] font-bold">{val}/5</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-[#252C39] flex items-center justify-between text-xs text-[#778397]">
                  <span>Evaluator: <strong>{rep.reviewerName}</strong></span>
                  <Link to={`/reports/${rep.id}`}>
                    <Button size="xs" variant="primary" iconRight={ExternalLink}>
                      Inspect Report
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-6 text-center text-xs text-[#778397] rounded-xl bg-[#11151D] border border-[#252C39]">
            Candidate has not yet completed peer-reviewed evaluation reports.
          </div>
        )}
      </div>

      {/* Project Evidence Gallery */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-[#F3F5F9] flex items-center gap-2">
          <FolderGit2 className="w-5 h-5 text-[#6487FF]" />
          Project Evidence Gallery ({candidateProjects.length})
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {candidateProjects.map(proj => (
            <div key={proj.id} className="p-5 rounded-xl bg-[#11151D] border border-[#252C39] space-y-3">
              <div className="flex items-start justify-between">
                <Badge variant="blue" size="xs">{proj.category}</Badge>
                <StatusBadge status={proj.status} />
              </div>

              <h3 className="font-semibold text-sm text-[#F3F5F9]">{proj.title}</h3>
              <p className="text-xs text-[#A3ADBD] line-clamp-2">{proj.description}</p>

              <div className="flex flex-wrap gap-1">
                {proj.technologies.slice(0, 4).map(t => (
                  <span key={t} className="px-2 py-0.5 text-[10px] font-mono rounded bg-[#171C26] text-[#A3ADBD]">
                    {t}
                  </span>
                ))}
              </div>

              <div className="pt-3 border-t border-[#252C39] flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-[#778397]">
                  {proj.githubUrl && (
                    <a href={proj.githubUrl} target="_blank" rel="noreferrer" className="hover:text-white">
                      <Github className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {proj.liveDemoUrl && (
                    <a href={proj.liveDemoUrl} target="_blank" rel="noreferrer" className="text-[#6487FF] hover:underline">
                      <Globe className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
                <Link to={`/candidate/projects/${proj.id}`}>
                  <Button size="xs" variant="ghost" iconRight={ExternalLink}>
                    View Evidence
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <AppShell pageTitle={`Candidate Profile: ${candidate.name}`}>
      {content}
    </AppShell>
  );
}
