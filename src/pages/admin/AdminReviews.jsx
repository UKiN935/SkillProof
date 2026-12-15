import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppData } from '../../context/AppDataContext';
import { AppShell } from '../../components/layout/AppShell';
import { Button } from '../../components/common/Button';
import { StatusBadge, Badge } from '../../components/common/Badge';
import { ScoreIndicator } from '../../components/common/ScoreIndicator';
import { EmptyState } from '../../components/common/Breadcrumbs';
import { FileCheck2, Search, ExternalLink } from 'lucide-react';

export function AdminReviews() {
  const { reviews } = useAppData();
  const [search, setSearch] = useState('');

  const filtered = reviews.filter(r =>
    r.projectTitle.toLowerCase().includes(search.toLowerCase()) ||
    r.candidateName.toLowerCase().includes(search.toLowerCase()) ||
    r.reviewerName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppShell pageTitle="Review Moderation">
      <div className="space-y-6 text-left">
        <div>
          <h1 className="text-2xl font-bold text-[#F3F5F9]">Review Moderation Queue</h1>
          <p className="text-xs text-[#778397] mt-0.5">
            Audit evaluation rigor and inspect reviewer assessments across projects.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[#11151D] border border-[#252C39]">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search reviews by project, candidate, or reviewer..."
            className="w-full bg-[#171C26] border border-[#252C39] rounded-lg px-3.5 py-1.5 text-xs text-[#F3F5F9] placeholder-[#778397] outline-none"
          />
        </div>

        <div className="space-y-3">
          {filtered.map(r => (
            <div
              key={r.id}
              className="p-5 rounded-xl bg-[#11151D] border border-[#252C39] flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <StatusBadge status={r.status} />
                  <span className="font-mono text-xs text-[#778397]">Assigned: {r.assignedDate}</span>
                </div>
                <h3 className="font-semibold text-sm text-[#F3F5F9]">{r.projectTitle}</h3>
                <div className="text-xs text-[#A3ADBD]">
                  Candidate: <strong>{r.candidateName}</strong> • Reviewer: <strong>{r.reviewerName}</strong>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {r.totalScore > 0 && (
                  <ScoreIndicator score={r.totalScore} maxScore={30} />
                )}
                <Link to={`/reviewer/reviews/${r.id}`}>
                  <Button size="xs" variant="ghost" iconRight={ExternalLink}>
                    Audit Workspace
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
