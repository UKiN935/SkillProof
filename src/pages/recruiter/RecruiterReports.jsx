import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppData } from '../../context/AppDataContext';
import { AppShell } from '../../components/layout/AppShell';
import { Button } from '../../components/common/Button';
import { ScoreIndicator } from '../../components/common/ScoreIndicator';
import { EmptyState } from '../../components/common/Breadcrumbs';
import { FileText, Search, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export function RecruiterReports() {
  const { reports } = useAppData();
  const [search, setSearch] = useState('');

  const filtered = reports.filter(r =>
    r.projectTitle.toLowerCase().includes(search.toLowerCase()) ||
    r.candidateName.toLowerCase().includes(search.toLowerCase()) ||
    r.technologies.some(t => t.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <AppShell pageTitle="Verified Reports">
      <div className="space-y-6 text-left">
        <div>
          <h1 className="text-2xl font-bold text-[#F3F5F9] flex items-center gap-2">
            <FileText className="w-6 h-6 text-[#6487FF]" />
            Verified Technical Demonstration Reports
          </h1>
          <p className="text-xs text-[#778397] mt-0.5">
            Transparent assessment records signed by senior peer reviewers.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[#11151D] border border-[#252C39]">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search reports by project, candidate, or technology..."
            className="w-full bg-[#171C26] border border-[#252C39] rounded-lg px-3.5 py-1.5 text-xs text-[#F3F5F9] placeholder-[#778397] outline-none"
          />
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map(report => (
              <div
                key={report.id}
                className="p-6 rounded-2xl bg-[#11151D] border border-[#252C39] hover:border-[#343D4D] transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-[#55C99A] font-bold flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" /> Published Report
                    </span>
                    <ScoreIndicator score={report.totalScore} maxScore={30} />
                  </div>

                  <Link to={`/reports/${report.id}`}>
                    <h3 className="text-base font-bold text-[#F3F5F9] hover:text-[#6487FF] transition-colors">
                      {report.projectTitle}
                    </h3>
                  </Link>

                  <div className="text-xs text-[#A3ADBD]">
                    Candidate: <strong>{report.candidateName}</strong> • Evaluator: <strong>{report.reviewerName}</strong>
                  </div>

                  <p className="text-xs text-[#778397] line-clamp-2 italic">
                    "{report.overallFeedback}"
                  </p>

                  <div className="flex flex-wrap gap-1">
                    {report.technologies.slice(0, 4).map(t => (
                      <span key={t} className="px-2 py-0.5 text-[10px] font-mono rounded bg-[#171C26] text-[#A3ADBD] border border-[#252C39]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#252C39] flex items-center justify-between text-xs text-[#778397]">
                  <span>{report.publishedAt}</span>
                  <Link to={`/reports/${report.id}`}>
                    <Button size="xs" variant="primary" iconRight={ArrowUpRight}>
                      Inspect Report
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={FileText}
            title="No reports match your query"
            description="Try modifying your keyword search."
          />
        )}
      </div>
    </AppShell>
  );
}
