import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink, Award, FileText, CheckCircle2, Bookmark, BookmarkCheck } from 'lucide-react';
import { Github } from './Icons';
import { StatusBadge, Badge } from './Badge';
import { Button } from './Button';

export function Card({ children, className = '', hover = true, onClick, ...props }) {
  return (
    <div
      onClick={onClick}
      className={`bg-[#11151D] border border-[#252C39] rounded-xl p-5 transition-all duration-150 ${
        hover ? 'hover:border-[#343D4D] hover:bg-[#171C26]/60' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function MetricCard({ title, value, change, changeType = 'positive', icon: Icon, subtitle, className = '' }) {
  return (
    <div className={`bg-[#11151D] border border-[#252C39] rounded-xl p-5 text-left relative overflow-hidden transition-all hover:border-[#343D4D] ${className}`}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-[#778397] uppercase tracking-wider">{title}</span>
        {Icon && (
          <div className="p-2 rounded-lg bg-[#171C26] text-[#6487FF] border border-[#252C39]">
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>
      <div className="mt-3 flex items-baseline gap-2">
        <span className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F3F5F9] font-mono">{value}</span>
        {change && (
          <span className={`text-xs font-medium ${changeType === 'positive' ? 'text-[#55C99A]' : 'text-[#A3ADBD]'}`}>
            {change}
          </span>
        )}
      </div>
      {subtitle && <p className="mt-1 text-xs text-[#A3ADBD]">{subtitle}</p>}
    </div>
  );
}

export function ProjectCard({ project, onEdit, onDelete, viewDetailsPath }) {
  const detailsPath = viewDetailsPath || `/candidate/projects/${project.id}`;

  return (
    <div className="group bg-[#11151D] border border-[#252C39] hover:border-[#343D4D] rounded-xl p-5 flex flex-col justify-between text-left transition-all duration-150 relative">
      <div>
        <div className="flex items-start justify-between gap-3 mb-2.5">
          <Badge variant="blue" size="xs">{project.category}</Badge>
          <StatusBadge status={project.status} />
        </div>

        <Link to={detailsPath} className="block">
          <h3 className="font-semibold text-base text-[#F3F5F9] group-hover:text-[#6487FF] transition-colors line-clamp-1">
            {project.title}
          </h3>
        </Link>

        <p className="mt-2 text-xs text-[#A3ADBD] line-clamp-2 leading-relaxed">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {(project.technologies || []).slice(0, 4).map((tech, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 text-[11px] rounded bg-[#171C26] text-[#A3ADBD] border border-[#252C39]"
            >
              {tech}
            </span>
          ))}
          {(project.technologies || []).length > 4 && (
            <span className="px-1.5 py-0.5 text-[10px] text-[#778397]">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>
      </div>

      <div className="mt-5 pt-3.5 border-t border-[#252C39] flex items-center justify-between text-xs text-[#778397]">
        <div className="flex items-center gap-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="hover:text-[#F3F5F9] transition-colors p-1"
              title="GitHub Repository"
            >
              <Github className="w-3.5 h-3.5" />
            </a>
          )}
          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="hover:text-[#6487FF] transition-colors p-1"
              title="Live Demo"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
          <span>{project.submittedAt || 'Draft'}</span>
        </div>

        <div className="flex items-center gap-2">
          {project.reportId && (
            <Link
              to={`/reports/${project.reportId}`}
              className="inline-flex items-center gap-1 text-[11px] text-[#55C99A] hover:underline"
            >
              <FileText className="w-3 h-3" /> Report
            </Link>
          )}
          <Link
            to={detailsPath}
            className="text-xs font-medium text-[#6487FF] hover:text-[#7998FF] flex items-center gap-0.5"
          >
            View Details <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function CandidateCard({
  candidate,
  isSaved = false,
  onToggleSave,
  onAddToCompare,
  isInCompare = false
}) {
  return (
    <div className="bg-[#11151D] border border-[#252C39] hover:border-[#343D4D] rounded-xl p-5 flex flex-col justify-between text-left transition-all">
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <img
              src={candidate.avatar}
              alt={candidate.name}
              className="w-12 h-12 rounded-xl object-cover border border-[#252C39]"
            />
            <div>
              <Link to={`/candidates/${candidate.id}`}>
                <h3 className="font-semibold text-sm text-[#F3F5F9] hover:text-[#6487FF] transition-colors">
                  {candidate.name}
                </h3>
              </Link>
              <p className="text-xs text-[#A3ADBD] line-clamp-1">{candidate.headline}</p>
            </div>
          </div>
          {onToggleSave && (
            <button
              onClick={() => onToggleSave(candidate.id)}
              className={`p-1.5 rounded-lg border transition-colors ${
                isSaved
                  ? 'bg-[#6487FF]/10 text-[#6487FF] border-[#6487FF]/30'
                  : 'bg-[#171C26] text-[#778397] border-[#252C39] hover:text-white'
              }`}
              title={isSaved ? "Saved" : "Save candidate"}
            >
              {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
            </button>
          )}
        </div>

        <p className="text-xs text-[#778397] line-clamp-2 mb-3.5">
          {candidate.bio}
        </p>

        {/* Skills */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {(candidate.skills || []).slice(0, 4).map((skill, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 text-[11px] font-mono rounded bg-[#171C26] text-[#A3ADBD] border border-[#252C39]"
            >
              {skill}
            </span>
          ))}
          {(candidate.skills || []).length > 4 && (
            <span className="px-1.5 py-0.5 text-[10px] text-[#778397]">
              +{candidate.skills.length - 4}
            </span>
          )}
        </div>

        {/* Verification metrics */}
        <div className="grid grid-cols-2 gap-2 p-2.5 rounded-lg bg-[#171C26]/60 border border-[#252C39]/80 text-center mb-3">
          <div>
            <div className="text-[10px] uppercase tracking-wider text-[#778397]">Top Verified</div>
            <div className="text-xs font-mono font-bold text-[#55C99A] mt-0.5">
              {candidate.topScore > 0 ? `${candidate.topScore}/30 (${candidate.topScorePercentage}%)` : 'Evaluating'}
            </div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-wider text-[#778397]">Reports</div>
            <div className="text-xs font-mono font-bold text-[#F3F5F9] mt-0.5">
              {candidate.publishedReportsCount} Published
            </div>
          </div>
        </div>
      </div>

      <div className="pt-3 border-t border-[#252C39] flex items-center justify-between gap-2">
        {onAddToCompare && (
          <Button
            size="xs"
            variant={isInCompare ? "secondary" : "outline"}
            onClick={() => onAddToCompare(candidate.id)}
          >
            {isInCompare ? "In Compare" : "+ Compare"}
          </Button>
        )}
        <Link to={`/candidates/${candidate.id}`} className="ml-auto">
          <Button size="xs" variant="primary" iconRight={ArrowUpRight}>
            View Profile
          </Button>
        </Link>
      </div>
    </div>
  );
}
