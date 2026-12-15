import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAppData } from '../../context/AppDataContext';
import { AppShell } from '../../components/layout/AppShell';
import { Button } from '../../components/common/Button';
import { StatusBadge, Badge } from '../../components/common/Badge';
import { ScoreIndicator } from '../../components/common/ScoreIndicator';
import { EmptyState } from '../../components/common/Breadcrumbs';
import {
  CheckSquare,
  Search,
  Filter,
  ArrowUpRight,
  LayoutGrid,
  List,
  FolderGit2,
  Calendar,
  ExternalLink
} from 'lucide-react';

export function ReviewerAssignments() {
  const { reviews } = useAppData();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [viewMode, setViewMode] = useState('list'); // 'list' | 'grid'

  const filtered = useMemo(() => {
    return reviews.filter(r => {
      const matchSearch = r.projectTitle.toLowerCase().includes(search.toLowerCase()) ||
        r.candidateName.toLowerCase().includes(search.toLowerCase()) ||
        r.technologies.some(t => t.toLowerCase().includes(search.toLowerCase()));

      const matchStatus = statusFilter === 'All' || r.status.toLowerCase() === statusFilter.toLowerCase();
      return matchSearch && matchStatus;
    });
  }, [reviews, search, statusFilter]);

  const statuses = ['All', 'Pending', 'In Progress', 'Changes Requested', 'Completed'];

  return (
    <AppShell pageTitle="Reviewer Assignments">
      <div className="space-y-6 text-left">
        <div>
          <h1 className="text-2xl font-bold text-[#F3F5F9]">Review Assignments Queue</h1>
          <p className="text-xs text-[#778397] mt-0.5">
            Technical submissions assigned to you for peer evaluation and rubric scoring.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="p-4 rounded-xl bg-[#11151D] border border-[#252C39] space-y-3">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative w-full sm:flex-1">
              <Search className="w-4 h-4 text-[#778397] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search assignments by candidate, project, or tech stack..."
                className="w-full bg-[#171C26] border border-[#252C39] rounded-lg pl-9 pr-4 py-1.5 text-xs text-[#F3F5F9] placeholder-[#778397] focus:border-[#6487FF] outline-none"
              />
            </div>

            <div className="flex items-center bg-[#171C26] p-0.5 rounded-lg border border-[#252C39]">
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded ${viewMode === 'list' ? 'bg-[#11151D] text-[#6487FF]' : 'text-[#778397] hover:text-[#F3F5F9]'}`}
                title="List View"
              >
                <List className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-[#11151D] text-[#6487FF]' : 'text-[#778397] hover:text-[#F3F5F9]'}`}
                title="Grid View"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#252C39] text-xs">
            <span className="text-[11px] text-[#778397] font-medium mr-1">Status:</span>
            {statuses.map(st => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-2.5 py-1 rounded-md text-[11px] transition-all ${
                  statusFilter === st
                    ? 'bg-[#6487FF] text-white font-semibold'
                    : 'bg-[#171C26] text-[#A3ADBD] hover:text-[#F3F5F9] border border-[#252C39]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        {filtered.length > 0 ? (
          viewMode === 'list' ? (
            <div className="space-y-3">
              {filtered.map(item => (
                <div
                  key={item.id}
                  className="p-5 rounded-xl bg-[#11151D] border border-[#252C39] hover:border-[#343D4D] transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <StatusBadge status={item.status} />
                      <span className="text-[11px] text-[#778397] font-mono">Assigned: {item.assignedDate}</span>
                    </div>
                    <Link to={`/reviewer/reviews/${item.id}`}>
                      <h3 className="font-semibold text-sm text-[#F3F5F9] hover:text-[#6487FF] transition-colors">
                        {item.projectTitle}
                      </h3>
                    </Link>
                    <div className="text-xs text-[#A3ADBD]">
                      Candidate: <strong>{item.candidateName}</strong>
                    </div>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {item.technologies.map(t => (
                        <span key={t} className="px-2 py-0.5 text-[10px] font-mono rounded bg-[#171C26] text-[#A3ADBD] border border-[#252C39]">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    {item.totalScore > 0 && (
                      <ScoreIndicator score={item.totalScore} maxScore={30} />
                    )}
                    <Link to={`/reviewer/reviews/${item.id}`}>
                      <Button size="sm" variant={item.status === 'Completed' ? 'secondary' : 'primary'} iconRight={ArrowUpRight}>
                        {item.status === 'Completed' ? 'Inspect' : 'Evaluate'}
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map(item => (
                <div
                  key={item.id}
                  className="p-5 rounded-xl bg-[#11151D] border border-[#252C39] flex flex-col justify-between space-y-4"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <StatusBadge status={item.status} />
                      <span className="text-[10px] text-[#778397]">{item.assignedDate}</span>
                    </div>
                    <h3 className="font-semibold text-sm text-[#F3F5F9] line-clamp-1">{item.projectTitle}</h3>
                    <p className="text-xs text-[#A3ADBD] mt-1">{item.candidateName}</p>
                    <div className="flex flex-wrap gap-1 mt-3">
                      {item.technologies.slice(0, 3).map(t => (
                        <span key={t} className="px-1.5 py-0.2 rounded bg-[#171C26] text-[10px] text-[#A3ADBD]">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#252C39] flex items-center justify-between">
                    {item.totalScore > 0 ? (
                      <span className="text-xs font-mono font-bold text-[#55C99A]">{item.totalScore}/30</span>
                    ) : <span className="text-xs text-[#778397]">Unscored</span>}
                    <Link to={`/reviewer/reviews/${item.id}`}>
                      <Button size="xs" variant="primary">
                        Review Workspace
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
          <EmptyState
            icon={CheckSquare}
            title="No assignments found"
            description="All candidate submissions matching your filter criteria have been reviewed."
          />
        )}
      </div>
    </AppShell>
  );
}
