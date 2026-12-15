import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppData } from '../../context/AppDataContext';
import { AppShell } from '../../components/layout/AppShell';
import { Button } from '../../components/common/Button';
import { ScoreIndicator, ProgressBar } from '../../components/common/ScoreIndicator';
import { EmptyState } from '../../components/common/Breadcrumbs';
import { RUBRIC_CRITERIA_INFO } from '../../components/common/RubricRow';
import {
  GitCompare,
  X,
  Plus,
  ExternalLink,
  Award,
  CheckCircle2,
  Trash2,
  UserCheck
} from 'lucide-react';

export function CandidateCompare() {
  const {
    candidates,
    reports,
    compareCandidateIds,
    removeFromCompare,
    clearCompare,
    addToCompare
  } = useAppData();

  const [selectedToAdd, setSelectedToAdd] = useState('');

  const comparedCandidates = candidates.filter(c => compareCandidateIds.includes(c.id));
  const availableToAdd = candidates.filter(c => !compareCandidateIds.includes(c.id));

  const handleAddCandidate = (e) => {
    e.preventDefault();
    if (selectedToAdd) {
      addToCompare(selectedToAdd);
      setSelectedToAdd('');
    }
  };

  return (
    <AppShell pageTitle="Candidate Comparison">
      <div className="space-y-6 text-left">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#F3F5F9] flex items-center gap-2">
              <GitCompare className="w-6 h-6 text-[#6487FF]" />
              Talent Evidence Comparison
            </h1>
            <p className="text-xs text-[#778397] mt-0.5">
              Side-by-side evaluation of technical competencies, project evidence, and peer rubric scores.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {comparedCandidates.length > 0 && (
              <Button variant="ghost" size="sm" onClick={clearCompare}>
                Clear Comparison
              </Button>
            )}

            {comparedCandidates.length < 3 && availableToAdd.length > 0 && (
              <div className="flex items-center gap-1.5">
                <select
                  value={selectedToAdd}
                  onChange={(e) => setSelectedToAdd(e.target.value)}
                  className="bg-[#11151D] border border-[#252C39] rounded-lg px-2.5 py-1.5 text-xs text-[#F3F5F9] outline-none"
                >
                  <option value="">+ Add candidate...</option>
                  {availableToAdd.map(c => (
                    <option key={c.id} value={c.id}>{c.name} ({c.skills.slice(0, 2).join(', ')})</option>
                  ))}
                </select>
                {selectedToAdd && (
                  <Button size="xs" variant="primary" onClick={handleAddCandidate}>
                    Add
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>

        {comparedCandidates.length > 0 ? (
          <div className="overflow-x-auto pb-4">
            <div className={`grid grid-cols-1 md:grid-cols-${comparedCandidates.length} gap-6 min-w-[650px]`}>
              {comparedCandidates.map(cand => {
                const candReports = reports.filter(r => r.candidateId === cand.id);
                const bestReport = candReports.sort((a, b) => b.totalScore - a.totalScore)[0];

                return (
                  <div
                    key={cand.id}
                    className="p-6 rounded-2xl bg-[#11151D] border border-[#252C39] space-y-6 relative"
                  >
                    {/* Remove button */}
                    <button
                      onClick={() => removeFromCompare(cand.id)}
                      className="absolute top-4 right-4 p-1.5 rounded-lg text-[#778397] hover:text-[#F07883] hover:bg-[#171C26] transition-colors"
                      title="Remove from comparison"
                    >
                      <X className="w-4 h-4" />
                    </button>

                    {/* Candidate Identity */}
                    <div className="flex items-center gap-3 pr-6">
                      <img
                        src={cand.avatar}
                        alt={cand.name}
                        className="w-14 h-14 rounded-xl object-cover border border-[#343D4D]"
                      />
                      <div className="min-w-0">
                        <Link to={`/candidates/${cand.id}`}>
                          <h3 className="font-bold text-base text-[#F3F5F9] hover:text-[#6487FF] transition-colors truncate">
                            {cand.name}
                          </h3>
                        </Link>
                        <p className="text-xs text-[#A3ADBD] line-clamp-1">{cand.headline}</p>
                        <span className="text-[10px] text-[#778397]">{cand.location}</span>
                      </div>
                    </div>

                    {/* Verified Score Card */}
                    <div className="p-4 rounded-xl bg-[#0D1017] border border-[#252C39] text-center space-y-2">
                      <span className="text-[10px] uppercase font-bold text-[#778397] tracking-wider block">
                        Top Verified Score
                      </span>
                      <div className="font-mono text-3xl font-extrabold text-[#55C99A]">
                        {cand.topScore > 0 ? `${cand.topScore}/30` : 'Evaluating'}
                      </div>
                      <div className="text-xs text-[#A3ADBD] font-medium">
                        {cand.topScorePercentage > 0 ? `${cand.topScorePercentage}% Verification Rating` : 'Under Review'}
                      </div>
                    </div>

                    {/* Metrics Summary */}
                    <div className="grid grid-cols-2 gap-2 text-center text-xs pt-1">
                      <div className="p-2.5 rounded-lg bg-[#171C26]">
                        <div className="text-[10px] text-[#778397] uppercase">Projects</div>
                        <div className="font-mono font-bold text-[#F3F5F9] mt-0.5">{cand.projectCount}</div>
                      </div>
                      <div className="p-2.5 rounded-lg bg-[#171C26]">
                        <div className="text-[10px] text-[#778397] uppercase">Reports</div>
                        <div className="font-mono font-bold text-[#F3F5F9] mt-0.5">{cand.publishedReportsCount}</div>
                      </div>
                    </div>

                    {/* Skills */}
                    <div>
                      <span className="text-[10px] font-semibold text-[#778397] uppercase tracking-wider block mb-2">
                        Demonstrated Skills
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {cand.skills.map(s => (
                          <span
                            key={s}
                            className="px-2 py-0.5 text-xs font-mono rounded bg-[#171C26] text-[#A3ADBD] border border-[#252C39]"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Rubric Breakdown from Best Report */}
                    {bestReport?.rubric ? (
                      <div className="space-y-2 pt-3 border-t border-[#252C39]">
                        <span className="text-[10px] font-semibold text-[#778397] uppercase tracking-wider block">
                          Rubric Breakdown ({bestReport.projectTitle})
                        </span>
                        {Object.entries(bestReport.rubric).map(([k, val]) => (
                          <div key={k} className="flex items-center justify-between text-xs">
                            <span className="text-[#A3ADBD] capitalize">{k.replace(/([A-Z])/g, ' $1')}</span>
                            <div className="flex items-center gap-1.5 font-mono">
                              <span className="font-bold text-[#F3F5F9]">{val}/5</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="pt-3 border-t border-[#252C39] text-xs text-[#778397] italic">
                        Detailed rubric breakdown in progress.
                      </div>
                    )}

                    {/* Highlighted Strengths */}
                    {bestReport?.strengths && (
                      <div className="space-y-1.5 pt-3 border-t border-[#252C39]">
                        <span className="text-[10px] font-semibold text-[#55C99A] uppercase tracking-wider block">
                          Peer-Verified Strengths
                        </span>
                        <ul className="space-y-1 text-xs text-[#A3ADBD]">
                          {bestReport.strengths.slice(0, 2).map((s, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#55C99A] shrink-0 mt-0.5" />
                              <span className="line-clamp-2">{s}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* View Profile Action */}
                    <div className="pt-4 border-t border-[#252C39]">
                      <Link to={`/candidates/${cand.id}`}>
                        <Button variant="primary" size="sm" className="w-full" iconRight={ExternalLink}>
                          View Full Profile
                        </Button>
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <EmptyState
            icon={GitCompare}
            title="No candidates selected for comparison"
            description="Select candidates from the talent directory or choose from the dropdown above to compare up to 3 engineers side by side."
            actionLabel="Explore Candidates"
            onAction={() => window.location.href = '#/recruiter/candidates'}
          />
        )}
      </div>
    </AppShell>
  );
}
