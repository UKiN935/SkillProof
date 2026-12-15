import React from 'react';
import { Link } from 'react-router-dom';
import { useAppData } from '../../context/AppDataContext';
import { AppShell } from '../../components/layout/AppShell';
import { MetricCard } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Badge, StatusBadge } from '../../components/common/Badge';
import {
  ShieldAlert,
  Users,
  FolderGit2,
  FileCheck2,
  Award,
  Activity,
  ArrowUpRight,
  TrendingUp,
  Clock,
  Sparkles
} from 'lucide-react';

export function AdminDashboard() {
  const { candidates, projects, reviews, reports, activity } = useAppData();

  const totalUsers = candidates.length + 3; // candidates + reviewers + admin
  const totalProjects = projects.length;
  const pendingReviews = reviews.filter(r => r.status === 'Pending' || r.status === 'In Progress').length;
  const publishedReports = reports.length;

  return (
    <AppShell pageTitle="Administration Console">
      <div className="space-y-8 text-left">
        {/* Banner */}
        <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#11151D] via-[#171C26] to-[#11151D] border border-[#252C39] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-[#F07883]/15 text-[#F07883] text-xs font-mono font-medium border border-[#F07883]/30">
              <ShieldAlert className="w-3.5 h-3.5" />
              SIMULATED ADMIN ENVIRONMENT
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F3F5F9] tracking-tight">
              Platform Governance & Moderation
            </h1>
            <p className="text-xs sm:text-sm text-[#A3ADBD] leading-relaxed">
              Demonstration oversight console to monitor users, moderate project evidence submissions, audit peer evaluations, and inspect live activity streams.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <Link to="/admin/activity">
              <Button variant="primary" icon={Activity}>
                Audit Activity Log
              </Button>
            </Link>
          </div>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            title="Total Accounts"
            value={totalUsers}
            subtitle="Candidates, reviewers & admins"
            icon={Users}
          />
          <MetricCard
            title="Demonstrated Projects"
            value={totalProjects}
            subtitle="Indexed project submissions"
            icon={FolderGit2}
          />
          <MetricCard
            title="Pending Evaluations"
            value={pendingReviews}
            subtitle="Submissions undergoing review"
            icon={Clock}
          />
          <MetricCard
            title="Published Reports"
            value={publishedReports}
            subtitle="Peer evaluations issued"
            icon={Award}
          />
        </div>

        {/* Main Grid: Moderation Queues & Activity Feed */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Submissions to Moderate */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-[#F3F5F9]">Project Moderation Queue</h2>
                <p className="text-xs text-[#778397]">Recent technical submissions across all candidates</p>
              </div>
              <Link to="/admin/projects" className="text-xs text-[#6487FF] hover:underline">
                View All ({projects.length})
              </Link>
            </div>

            <div className="space-y-3">
              {projects.slice(0, 5).map(proj => (
                <div
                  key={proj.id}
                  className="p-4 rounded-xl bg-[#11151D] border border-[#252C39] flex items-center justify-between gap-4"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <StatusBadge status={proj.status} />
                      <span className="text-xs font-semibold text-[#F3F5F9] truncate">
                        {proj.title}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#A3ADBD]">
                      Author: {proj.candidateName} • Category: {proj.category}
                    </div>
                  </div>
                  <Link to={`/candidate/projects/${proj.id}`}>
                    <Button size="xs" variant="ghost" iconRight={ArrowUpRight}>
                      Inspect
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Real-Time System Activity Feed */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#F3F5F9] flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#6487FF]" />
                Recent System Activity
              </h2>
              <Link to="/admin/activity" className="text-xs text-[#6487FF] hover:underline">
                Audit Log
              </Link>
            </div>

            <div className="p-4 rounded-xl bg-[#11151D] border border-[#252C39] space-y-3">
              {activity.slice(0, 5).map(act => (
                <div key={act.id} className="text-xs space-y-0.5 pb-2 border-b border-[#252C39] last:border-none">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#F3F5F9]">{act.action}</span>
                    <span className="text-[10px] text-[#778397] font-mono">{act.timestamp}</span>
                  </div>
                  <p className="text-[11px] text-[#A3ADBD]">{act.details}</p>
                  <span className="text-[10px] text-[#778397] font-mono">By: {act.user} ({act.role})</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
