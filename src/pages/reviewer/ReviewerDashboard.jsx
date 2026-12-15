import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthDemo } from '../../context/AuthDemoContext';
import { useAppData } from '../../context/AppDataContext';
import { AppShell } from '../../components/layout/AppShell';
import { MetricCard } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { StatusBadge, Badge } from '../../components/common/Badge';
import { ScoreIndicator } from '../../components/common/ScoreIndicator';
import {
  CheckSquare,
  Clock,
  FileCheck2,
  FileText,
  ArrowUpRight,
  ExternalLink,
  PlusCircle,
  HelpCircle,
  Layers,
  Award
} from 'lucide-react';
import { Github } from '../../components/common/Icons';

export function ReviewerDashboard() {
  const { currentUser } = useAuthDemo();
  const { reviews, projects, reports } = useAppData();
  const navigate = useNavigate();

  // Metrics
  const assignedProjects = reviews.length;
  const pendingReviews = reviews.filter(r => r.status === 'Pending' || r.status === 'In Progress').length;
  const completedReviews = reviews.filter(r => r.status === 'Completed').length;
  const draftEvaluations = reviews.filter(r => r.status === 'In Progress').length;

  return (
    <AppShell pageTitle="Reviewer Workspace">
      <div className="space-y-8 text-left">
        {/* Welcome Section */}
        <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#11151D] via-[#171C26] to-[#11151D] border border-[#252C39] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-[#A78BFA]/10 text-[#A78BFA] text-xs font-mono font-medium border border-[#A78BFA]/20">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A78BFA]" />
              SENIOR PEER REVIEWER WORKSPACE
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F3F5F9] tracking-tight">
              Reviewer Console: {currentUser?.name || "Jordan Lee"}
            </h1>
            <p className="text-xs sm:text-sm text-[#A3ADBD] leading-relaxed">
              Evaluate assigned candidate submissions against our six core rubric dimensions. Challenge assertions with technical questions and publish verified demonstration reports.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <Link to="/reviewer/assignments">
              <Button variant="primary" icon={CheckSquare}>
                Review Queue ({pendingReviews})
              </Button>
            </Link>
            <Link to="/reviewer/questions">
              <Button variant="secondary" icon={HelpCircle}>
                Question Bank
              </Button>
            </Link>
          </div>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            title="Assigned Submissions"
            value={assignedProjects}
            subtitle="Total assigned in queue"
            icon={CheckSquare}
          />
          <MetricCard
            title="Pending Evaluations"
            value={pendingReviews}
            subtitle="Awaiting rubric scoring"
            icon={Clock}
          />
          <MetricCard
            title="Draft Evaluations"
            value={draftEvaluations}
            subtitle="Saved in progress"
            icon={FileCheck2}
          />
          <MetricCard
            title="Published Reports"
            value={completedReviews}
            subtitle="Verified demonstration reports"
            icon={Award}
          />
        </div>

        {/* Review Queue & Active Work */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Column: Active Evaluation Queue */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-[#F3F5F9]">Pending Review Queue</h2>
                <p className="text-xs text-[#778397]">Candidate submissions ready for rubric scoring</p>
              </div>
              <Link to="/reviewer/assignments" className="text-xs text-[#6487FF] hover:underline font-medium">
                View All ({reviews.length})
              </Link>
            </div>

            <div className="space-y-3">
              {reviews.map(item => (
                <div
                  key={item.id}
                  className="p-5 rounded-xl bg-[#11151D] border border-[#252C39] hover:border-[#343D4D] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <StatusBadge status={item.status} />
                      <span className="text-[11px] text-[#778397] font-mono">Assigned: {item.assignedDate}</span>
                    </div>
                    <h3 className="font-semibold text-sm text-[#F3F5F9] truncate">
                      {item.projectTitle}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-[#A3ADBD]">
                      <span>Candidate: <strong>{item.candidateName}</strong></span>
                    </div>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {item.technologies.slice(0, 4).map(t => (
                        <span key={t} className="px-1.5 py-0.2 rounded bg-[#171C26] text-[10px] text-[#A3ADBD]">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 shrink-0">
                    {item.totalScore > 0 && (
                      <ScoreIndicator score={item.totalScore} maxScore={30} />
                    )}
                    <Link to={`/reviewer/reviews/${item.id}`}>
                      <Button size="xs" variant={item.status === 'Completed' ? 'outline' : 'primary'} iconRight={ArrowUpRight}>
                        {item.status === 'Completed' ? 'Inspect Review' : 'Open Workspace'}
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Published Reports & Quick Guidelines */}
          <div className="space-y-6">
            <div className="p-5 rounded-xl bg-[#11151D] border border-[#252C39] space-y-3">
              <h3 className="text-sm font-semibold text-[#F3F5F9]">Reviewer Assessment Rubric</h3>
              <p className="text-xs text-[#A3ADBD] leading-relaxed">
                SkillProof evaluations require scoring each of the following dimensions on a 0 to 5 scale:
              </p>
              <ul className="space-y-2 text-xs text-[#778397]">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6487FF]" />
                  <span>1. Code Quality & Modularity</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6487FF]" />
                  <span>2. Technical Depth & Understanding</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6487FF]" />
                  <span>3. Problem-Solving Architecture</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6487FF]" />
                  <span>4. Project Functionality & UX</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6487FF]" />
                  <span>5. Verifiable Evidence Quality</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6487FF]" />
                  <span>6. Communication & Answers</span>
                </li>
              </ul>
            </div>

            <div className="p-5 rounded-xl bg-[#11151D] border border-[#252C39] space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#F3F5F9]">Recent Reports</h3>
                <Link to="/reviewer/reports" className="text-xs text-[#6487FF] hover:underline">
                  All
                </Link>
              </div>
              <div className="space-y-2 text-xs">
                {reports.slice(0, 3).map(rep => (
                  <Link
                    key={rep.id}
                    to={`/reports/${rep.id}`}
                    className="block p-2.5 rounded-lg bg-[#171C26] hover:bg-[#1C2330] border border-[#252C39] transition-all"
                  >
                    <div className="font-semibold text-[#F3F5F9] truncate">{rep.projectTitle}</div>
                    <div className="flex items-center justify-between text-[10px] text-[#778397] mt-1">
                      <span>Candidate: {rep.candidateName}</span>
                      <span className="text-[#55C99A] font-bold font-mono">{rep.totalScore}/30</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
