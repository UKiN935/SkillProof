import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppData } from '../../context/AppDataContext';
import { AppShell } from '../../components/layout/AppShell';
import { CandidateCard } from '../../components/common/Card';
import { EmptyState } from '../../components/common/Breadcrumbs';
import { Bookmark, Search } from 'lucide-react';

export function SavedCandidates() {
  const { candidates, savedCandidateIds, toggleSaveCandidate, compareCandidateIds, addToCompare } = useAppData();
  const [search, setSearch] = useState('');

  const savedList = candidates.filter(c => savedCandidateIds.includes(c.id));
  const filtered = savedList.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.skills.some(s => s.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <AppShell pageTitle="Saved Candidates">
      <div className="space-y-6 text-left">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-[#F3F5F9] flex items-center gap-2">
              <Bookmark className="w-6 h-6 text-[#6487FF]" />
              Saved Talent Shortlist ({savedList.length})
            </h1>
            <p className="text-xs text-[#778397] mt-0.5">
              Candidates bookmarked for technical interviews and engineering outreach.
            </p>
          </div>
        </div>

        {savedList.length > 0 && (
          <div className="p-4 rounded-xl bg-[#11151D] border border-[#252C39]">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search your saved candidates by name or skill..."
              className="w-full bg-[#171C26] border border-[#252C39] rounded-lg px-3.5 py-1.5 text-xs text-[#F3F5F9] placeholder-[#778397] outline-none"
            />
          </div>
        )}

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(cand => (
              <CandidateCard
                key={cand.id}
                candidate={cand}
                isSaved={true}
                onToggleSave={toggleSaveCandidate}
                isInCompare={compareCandidateIds.includes(cand.id)}
                onAddToCompare={addToCompare}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Bookmark}
            title={savedList.length === 0 ? "No candidates saved yet" : "No saved candidates match search"}
            description="Browse the candidate directory to save top verified engineering talent to your shortlist."
            actionLabel="Explore Talent Directory"
            onAction={() => window.location.href = '#/recruiter/candidates'}
          />
        )}
      </div>
    </AppShell>
  );
}
