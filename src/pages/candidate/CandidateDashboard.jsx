import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthDemo } from '../../context/AuthDemoContext';
import { useAppData } from '../../context/AppDataContext';
import { AppShell } from '../../components/layout/AppShell';
import { MetricCard, ProjectCard } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { StatusBadge, Badge } from '../../components/common/Badge';
import { ProgressBar } from '../../components/common/ScoreIndicator';
import {
  FolderGit2,
  FileCheck2,
  FileText,
  Clock,
  PlusCircle,
  User,
  ArrowUpRight,
  ExternalLink,
  Award,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { Github } from '../../components/common/Icons';

export function CandidateDashboard() {
  const { currentUser } = useAuthDemo();
  const { projects, assessments, reports } = useAppData();
  const navigate = useNavigate();

  const candidateId = currentUser?.candidateId || "cand-1";
  const myProjects = projects.filter(p => p.candidateId === candidateId);
  const myReports = reports.filter(r => r.candidateId === candidateId);
  const myAssessments = assessments.filter(a => a.candidateId === candidateId);

  // Derived metrics
  const totalProjects = myProjects.length;
  const pendingReviews = myProjects.filter(p => p.status === 'Submitted' || p.status === 'Under Review').length;
  const completedReviews = myProjects.filter(p => p.status === 'Reviewed').length;
  const publishedReports = myReports.length;

  const pendingQuestions = myAssessments.flatMap(a => a.questions.filter(q => q.status === 'Unanswered' || !q.candidateAnswer));

  // Top score calculation
  const topScore = myReports.length > 0
    ? Math.max(...myReports.map(r => r.totalScore))
    : 0;

  return (
    <AppShell pageTitle="Candidate Workspace">
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#11151D] via-[#171C26] to-[#11151D] border border-[#252C39] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-[#6487FF]/10 text-[#6487FF] text-xs font-mono font-medium border border-[#6487FF]/20">
              <span className="w-1.5 h-1.5 rounded-full bg-[#6487FF]" />
              VERIFIED CANDIDATE WORKSPACE
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F3F5F9] tracking-tight">
              Good morning, {currentUser?.name?.split(' ')[0] || "Alex"}.
            </h1>
            <p className="text-xs sm:text-sm text-[#A3ADBD] leading-relaxed">
              Your work is your strongest evidence. Track project evaluations, answer technical questions from senior reviewers, and publish demonstration reports.
            </p>

            <div className="pt-2 max-w-xs">
              <ProgressBar value={85} label="Profile & Portfolio Completeness" color="blue" />
            </div>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap gap-2.5">
            <Link to="/candidate/projects/new">
              <Button variant="primary" icon={PlusCircle}>
                Add Project
              </Button>
            </Link>
            <Link to="/candidate/profile">
              <Button variant="secondary" icon={User}>
                Edit Profile
              </Button>
            </Link>
          </div>
        </div>

        {/* Dynamic Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            title="Total Projects"
            value={totalProjects}
            subtitle="Demonstrated in portfolio"
            icon={FolderGit2}
          />
          <MetricCard
            title="Under Review"
            value={pendingReviews}
            subtitle="Awaiting reviewer feedback"
            icon={Clock}
          />
          <MetricCard
            title="Completed"
            value={completedReviews}
            subtitle="Evaluations completed"
            icon={FileCheck2}
          />
          <MetricCard
            title="Verified Reports"
            value={publishedReports}
            subtitle={topScore > 0 ? `Top score: ${topScore}/30` : "No reports yet"}
            icon={Award}
          />
        </div>

        {/* Pending Technical Challenges Alert (if any) */}
        {pendingQuestions.length > 0 && (
          <div className="p-4 rounded-xl bg-[#E7B96A]/10 border border-[#E7B96A]/30 flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-[#E7B96A] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-[#F3F5F9]">
                  Action Required: {pendingQuestions.length} Technical Question(s) Pending
                </h4>
                <p className="text-xs text-[#A3ADBD] mt-0.5">
                  A reviewer has submitted questions regarding your project implementation. Answer them to complete your evaluation.
                </p>
              </div>
            </div>
            <Link to="/candidate/assessments">
              <Button size="sm" variant="warning">
                Answer Now
              </Button>
            </Link>
          </div>
        )}

        {/* Main Grid: Recent Projects & Sidebar Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Projects Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-[#F3F5F9]">My Projects</h2>
                <p className="text-xs text-[#778397]">Recent technical submissions</p>
              </div>
              <Link to="/candidate/projects" className="text-xs text-[#6487FF] hover:underline font-medium">
                View All ({myProjects.length})
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {myProjects.slice(0, 4).map(project => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>

          {/* Right Column: Recent Evaluation Reports & Skill Tags */}
          <div className="space-y-6">
            {/* Recent Reports Card */}
            <div className="p-5 rounded-xl bg-[#11151D] border border-[#252C39] space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#F3F5F9]">Verified Reports</h3>
                <Link to="/candidate/reports" className="text-xs text-[#6487FF] hover:underline">
                  All Reports
                </Link>
              </div>

              {myReports.length > 0 ? (
                <div className="space-y-3">
                  {myReports.map(rep => (
                    <div
                      key={rep.id}
                      onClick={() => navigate(`/reports/${rep.id}`)}
                      className="p-3 rounded-lg bg-[#171C26] hover:bg-[#1C2330] border border-[#252C39] cursor-pointer transition-all space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-[#F3F5F9] truncate max-w-[170px]">
                          {rep.projectTitle}
                        </span>
                        <span className="text-xs font-mono font-bold text-[#55C99A]">
                          {rep.totalScore}/30
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-[#778397]">
                        <span>Reviewer: {rep.reviewerName}</span>
                        <span>{rep.publishedAt}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-[#778397]">No published reports yet.</p>
              )}
            </div>

            {/* Quick Actions & Tips */}
            <div className="p-5 rounded-xl bg-[#11151D] border border-[#252C39] space-y-3">
              <h3 className="text-sm font-semibold text-[#F3F5F9]">Recommended Next Steps</h3>
              <ul className="space-y-2 text-xs text-[#A3ADBD]">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6487FF]" />
                  <span>Attach flamegraphs and Jepsen chaos logs to systems projects.</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#55C99A]" />
                  <span>Share published reports directly with recruiters via link.</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A78BFA]" />
                  <span>Update your profile with verified architecture badges.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
