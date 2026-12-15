import React from 'react';
import { Link } from 'react-router-dom';
import { useAuthDemo } from '../../context/AuthDemoContext';
import { useAppData } from '../../context/AppDataContext';
import { AppShell } from '../../components/layout/AppShell';
import { Button } from '../../components/common/Button';
import { Badge, StatusBadge } from '../../components/common/Badge';
import { ScoreIndicator } from '../../components/common/ScoreIndicator';
import { EmptyState } from '../../components/common/Breadcrumbs';
import { FileText, ExternalLink, Award, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export function CandidateReports() {
  const { currentUser } = useAuthDemo();
  const { reports } = useAppData();

  const candidateId = currentUser?.candidateId || "cand-1";
  const myReports = reports.filter(r => r.candidateId === candidateId);

  return (
    <AppShell pageTitle="Evaluation Reports">
      <div className="space-y-6 text-left">
        <div>
          <h1 className="text-2xl font-bold text-[#F3F5F9]">Verified Evaluation Reports</h1>
          <p className="text-xs text-[#778397] mt-0.5">
            Peer-reviewed technical reports demonstrating your engineering competencies.
          </p>
        </div>

        {myReports.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {myReports.map(report => (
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

                  <p className="text-xs text-[#A3ADBD] line-clamp-2 leading-relaxed">
                    "{report.overallFeedback}"
                  </p>

                  <div className="flex flex-wrap gap-1">
                    {report.technologies.slice(0, 4).map(t => (
                      <span key={t} className="px-2 py-0.5 text-[11px] font-mono rounded bg-[#171C26] text-[#A3ADBD] border border-[#252C39]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#252C39] flex items-center justify-between text-xs text-[#778397]">
                  <div>
                    <span>Evaluator: <strong>{report.reviewerName}</strong></span>
                    <div className="text-[10px] text-[#778397]">{report.publishedAt}</div>
                  </div>
                  <Link to={`/reports/${report.id}`}>
                    <Button size="xs" variant="primary" iconRight={ArrowUpRight}>
                      View Report
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={FileText}
            title="No evaluation reports published yet"
            description="Once peer reviewers complete scoring your projects, published verification reports will appear here."
            actionLabel="View My Projects"
            onAction={() => window.location.href = '#/candidate/projects'}
          />
        )}
      </div>
    </AppShell>
  );
}
