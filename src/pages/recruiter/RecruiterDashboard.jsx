import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthDemo } from '../../context/AuthDemoContext';
import { useAppData } from '../../context/AppDataContext';
import { AppShell } from '../../components/layout/AppShell';
import { MetricCard, CandidateCard } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import {
  Users,
  GitCompare,
  Bookmark,
  FileText,
  Search,
  ArrowUpRight,
  Award,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

export function RecruiterDashboard() {
  const { currentUser } = useAuthDemo();
  const { candidates, reports, savedCandidateIds, toggleSaveCandidate, compareCandidateIds, addToCompare } = useAppData();
  const navigate = useNavigate();

  const totalCandidates = candidates.length;
  const verifiedReportsCount = reports.length;
  const savedCount = savedCandidateIds.length;
  const comparedCount = compareCandidateIds.length;

  const savedCandidates = candidates.filter(c => savedCandidateIds.includes(c.id));
  const suggestedTalent = candidates.filter(c => c.topScore >= 27).slice(0, 3);

  return (
    <AppShell pageTitle="Recruiter Workspace">
      <div className="space-y-8 text-left">
        {/* Welcome Banner */}
        <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#11151D] via-[#171C26] to-[#11151D] border border-[#252C39] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-[#64D8E8]/10 text-[#64D8E8] text-xs font-mono font-medium border border-[#64D8E8]/20">
              <span className="w-1.5 h-1.5 rounded-full bg-[#64D8E8]" />
              EVIDENCE-DRIVEN TALENT DISCOVERY
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F3F5F9] tracking-tight">
              Technical Talent Overview
            </h1>
            <p className="text-xs sm:text-sm text-[#A3ADBD] leading-relaxed">
              Discover candidates whose technical skills are backed by tangible project repositories, reproducible benchmarks, and peer evaluations.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <Link to="/recruiter/candidates">
              <Button variant="primary" icon={Search}>
                Browse Directory
              </Button>
            </Link>
            <Link to="/recruiter/compare">
              <Button variant="secondary" icon={GitCompare}>
                Compare ({comparedCount})
              </Button>
            </Link>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            title="Total Candidates"
            value={totalCandidates}
            subtitle="Engineers in directory"
            icon={Users}
          />
          <MetricCard
            title="Verified Reports"
            value={verifiedReportsCount}
            subtitle="Peer evaluations published"
            icon={FileText}
          />
          <MetricCard
            title="Shortlisted Talent"
            value={savedCount}
            subtitle="Candidates in your saved list"
            icon={Bookmark}
          />
          <MetricCard
            title="In Comparison"
            value={comparedCount}
            subtitle="Candidates being compared"
            icon={GitCompare}
          />
        </div>

        {/* High-Scoring Verified Talent Spotlight */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-[#F3F5F9] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#6487FF]" />
                Top Performing Verified Talent
              </h2>
              <p className="text-xs text-[#778397]">Candidates with 90%+ peer evaluation scores</p>
            </div>
            <Link to="/recruiter/candidates" className="text-xs text-[#6487FF] hover:underline">
              Explore All Candidates →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {suggestedTalent.map(cand => (
              <CandidateCard
                key={cand.id}
                candidate={cand}
                isSaved={savedCandidateIds.includes(cand.id)}
                onToggleSave={toggleSaveCandidate}
                isInCompare={compareCandidateIds.includes(cand.id)}
                onAddToCompare={addToCompare}
              />
            ))}
          </div>
        </div>

        {/* Saved Candidates & Recently Published Reports */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Saved Shortlist */}
          <div className="p-5 rounded-2xl bg-[#11151D] border border-[#252C39] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#F3F5F9] flex items-center gap-2">
                <Bookmark className="w-4 h-4 text-[#6487FF]" />
                Saved Candidates ({savedCandidates.length})
              </h3>
              <Link to="/recruiter/saved" className="text-xs text-[#6487FF] hover:underline">
                View Shortlist
              </Link>
            </div>

            {savedCandidates.length > 0 ? (
              <div className="space-y-3">
                {savedCandidates.slice(0, 3).map(c => (
                  <div
                    key={c.id}
                    onClick={() => navigate(`/candidates/${c.id}`)}
                    className="p-3 rounded-xl bg-[#171C26] hover:bg-[#1C2330] border border-[#252C39] cursor-pointer transition-all flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <img src={c.avatar} alt={c.name} className="w-9 h-9 rounded-lg object-cover" />
                      <div>
                        <div className="text-xs font-semibold text-[#F3F5F9]">{c.name}</div>
                        <div className="text-[10px] text-[#A3ADBD]">{c.headline}</div>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-[#55C99A]">
                      {c.topScore > 0 ? `${c.topScore}/30` : 'Evaluating'}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#778397]">No candidates saved yet.</p>
            )}
          </div>

          {/* Recent Published Reports */}
          <div className="p-5 rounded-2xl bg-[#11151D] border border-[#252C39] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#F3F5F9] flex items-center gap-2">
                <Award className="w-4 h-4 text-[#55C99A]" />
                Recent Evaluation Reports
              </h3>
              <Link to="/recruiter/reports" className="text-xs text-[#6487FF] hover:underline">
                All Reports
              </Link>
            </div>

            <div className="space-y-3">
              {reports.slice(0, 3).map(r => (
                <div
                  key={r.id}
                  onClick={() => navigate(`/reports/${r.id}`)}
                  className="p-3 rounded-xl bg-[#171C26] hover:bg-[#1C2330] border border-[#252C39] cursor-pointer transition-all space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#F3F5F9] truncate max-w-[200px]">
                      {r.projectTitle}
                    </span>
                    <span className="text-xs font-mono font-bold text-[#55C99A]">
                      {r.totalScore}/30 ({r.percentage}%)
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-[#778397]">
                    <span>Candidate: {r.candidateName}</span>
                    <span>Reviewer: {r.reviewerName}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
