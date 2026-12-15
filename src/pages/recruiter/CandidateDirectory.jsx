import React, { useState, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { useAppData } from '../../context/AppDataContext';
import { useAuthDemo } from '../../context/AuthDemoContext';
import { AppShell } from '../../components/layout/AppShell';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { DemoNoticeBanner } from '../../components/common/DemoNoticeBanner';
import { CandidateCard } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { EmptyState } from '../../components/common/Breadcrumbs';
import {
  Search,
  SlidersHorizontal,
  Users,
  Award,
  Filter,
  CheckCircle2,
  X
} from 'lucide-react';

export function CandidateDirectory() {
  const location = useLocation();
  const isPublicRoute = location.pathname === '/candidates';
  const { currentRole } = useAuthDemo();
  const {
    candidates,
    savedCandidateIds,
    toggleSaveCandidate,
    compareCandidateIds,
    addToCompare
  } = useAppData();

  // Filters state
  const [search, setSearch] = useState('');
  const [selectedSkill, setSelectedSkill] = useState('All');
  const [scoreFilter, setScoreFilter] = useState('All');
  const [sortBy, setSortBy] = useState('score'); // 'score' | 'projects' | 'name'

  // Extract all unique skills
  const allSkills = useMemo(() => {
    const set = new Set();
    candidates.forEach(c => c.skills.forEach(s => set.add(s)));
    return ['All', ...Array.from(set).sort()];
  }, [candidates]);

  // Filtering & Sorting
  const filteredCandidates = useMemo(() => {
    return candidates.filter(c => {
      const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.headline.toLowerCase().includes(search.toLowerCase()) ||
        c.skills.some(s => s.toLowerCase().includes(search.toLowerCase()));

      const matchSkill = selectedSkill === 'All' || c.skills.includes(selectedSkill);

      let matchScore = true;
      if (scoreFilter === '90') matchScore = c.topScorePercentage >= 90;
      else if (scoreFilter === '80') matchScore = c.topScorePercentage >= 80;
      else if (scoreFilter === '70') matchScore = c.topScorePercentage >= 70;

      return matchSearch && matchSkill && matchScore;
    }).sort((a, b) => {
      if (sortBy === 'score') return (b.topScore || 0) - (a.topScore || 0);
      if (sortBy === 'projects') return (b.projectCount || 0) - (a.projectCount || 0);
      return a.name.localeCompare(b.name);
    });
  }, [candidates, search, selectedSkill, scoreFilter, sortBy]);

  const content = (
    <div className="space-y-6 text-left">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#F3F5F9]">Technical Candidate Directory</h1>
        <p className="text-xs text-[#778397] mt-0.5">
          Verified software engineers backed by project evidence, technical question responses, and signed rubric reports.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-xl bg-[#11151D] border border-[#252C39] space-y-3">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative w-full sm:flex-1">
            <Search className="w-4 h-4 text-[#778397] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by candidate name, specialty, or technology tag..."
              className="w-full bg-[#171C26] border border-[#252C39] rounded-lg pl-9 pr-4 py-1.5 text-xs text-[#F3F5F9] placeholder-[#778397] focus:border-[#6487FF] outline-none"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-[#171C26] border border-[#252C39] rounded-lg px-3 py-1.5 text-xs text-[#F3F5F9] outline-none cursor-pointer w-full sm:w-auto"
            >
              <option value="score">Highest Evaluation Score</option>
              <option value="projects">Most Demonstrated Projects</option>
              <option value="name">Alphabetical (Name)</option>
            </select>
          </div>
        </div>

        {/* Filter Chips: Skills & Score Thresholds */}
        <div className="pt-2 border-t border-[#252C39] space-y-2">
          {/* Score Thresholds */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[11px] text-[#778397] font-medium mr-1">Minimum Score:</span>
            {[
              { id: 'All', label: 'All Scores' },
              { id: '90', label: '90%+ Top Tier' },
              { id: '80', label: '80%+ Proficient' },
              { id: '70', label: '70%+ Competent' }
            ].map(sc => (
              <button
                key={sc.id}
                onClick={() => setScoreFilter(sc.id)}
                className={`px-2.5 py-0.5 rounded-md text-[11px] transition-all ${
                  scoreFilter === sc.id
                    ? 'bg-[#6487FF] text-white font-semibold'
                    : 'bg-[#171C26] text-[#A3ADBD] hover:text-[#F3F5F9] border border-[#252C39]'
                }`}
              >
                {sc.label}
              </button>
            ))}
          </div>

          {/* Popular Skill Filters */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1 text-xs">
            <span className="text-[11px] text-[#778397] font-medium mr-1">Skill Filter:</span>
            {allSkills.slice(0, 10).map(sk => (
              <button
                key={sk}
                onClick={() => setSelectedSkill(sk)}
                className={`px-2 py-0.5 rounded text-[11px] font-mono transition-all ${
                  selectedSkill === sk
                    ? 'bg-[#A78BFA] text-white font-bold'
                    : 'bg-[#171C26] text-[#A3ADBD] hover:bg-[#1C2330] border border-[#252C39]'
                }`}
              >
                {sk}
              </button>
            ))}

            {(search || selectedSkill !== 'All' || scoreFilter !== 'All') && (
              <button
                onClick={() => {
                  setSearch('');
                  setSelectedSkill('All');
                  setScoreFilter('All');
                }}
                className="text-[11px] text-[#6487FF] hover:underline ml-auto flex items-center gap-1"
              >
                <X className="w-3 h-3" /> Clear filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Result Count */}
      <div className="text-xs text-[#778397]">
        Showing {filteredCandidates.length} candidate(s)
      </div>

      {/* Candidate Grid */}
      {filteredCandidates.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCandidates.map(cand => (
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
      ) : (
        <EmptyState
          icon={Users}
          title="No candidates match criteria"
          description="Try selecting 'All Scores' or resetting your technical skill filter."
          actionLabel="Reset Search"
          onAction={() => {
            setSearch('');
            setSelectedSkill('All');
            setScoreFilter('All');
          }}
        />
      )}
    </div>
  );

  if (isPublicRoute) {
    return (
      <div className="min-h-screen bg-[#090B10] text-[#F3F5F9] flex flex-col selection:bg-[#6487FF]/30">
        <DemoNoticeBanner />
        <Navbar />
        <main className="flex-1 py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          {content}
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <AppShell pageTitle="Candidate Directory">
      {content}
    </AppShell>
  );
}
