import React, { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { AppShell } from '../../components/layout/AppShell';
import { Badge } from '../../components/common/Badge';
import { Activity, Search, Filter } from 'lucide-react';

export function AdminActivity() {
  const { activity } = useAppData();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered = activity.filter(a => {
    const matchSearch = a.action.toLowerCase().includes(search.toLowerCase()) ||
      a.details.toLowerCase().includes(search.toLowerCase()) ||
      a.user.toLowerCase().includes(search.toLowerCase());
    const matchCategory = selectedCategory === 'All' || a.category === selectedCategory;
    return matchSearch && matchCategory;
  });

  const categories = ['All', 'Evaluation', 'Review', 'Project', 'Recruiter', 'Profile', 'Assessment', 'System'];

  return (
    <AppShell pageTitle="System Audit Log">
      <div className="space-y-6 text-left">
        <div>
          <h1 className="text-2xl font-bold text-[#F3F5F9] flex items-center gap-2">
            <Activity className="w-6 h-6 text-[#6487FF]" />
            System Audit & Activity Feed
          </h1>
          <p className="text-xs text-[#778397] mt-0.5">
            Immutable demonstration activity trail documenting submissions, score evaluations, and recruiter actions.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="p-4 rounded-xl bg-[#11151D] border border-[#252C39] space-y-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search activity events by keyword, user, or action..."
            className="w-full bg-[#171C26] border border-[#252C39] rounded-lg px-3.5 py-1.5 text-xs text-[#F3F5F9] placeholder-[#778397] outline-none"
          />

          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#252C39] text-xs">
            <span className="text-[11px] text-[#778397] font-medium mr-1">Category:</span>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-2.5 py-0.5 rounded text-[11px] font-mono transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#6487FF] text-white font-bold'
                    : 'bg-[#171C26] text-[#A3ADBD] hover:text-[#F3F5F9] border border-[#252C39]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Activity Timeline */}
        <div className="space-y-3">
          {filtered.map(act => (
            <div
              key={act.id}
              className="p-4 rounded-xl bg-[#11151D] border border-[#252C39] flex items-start justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Badge variant="blue" size="xs">{act.category}</Badge>
                  <span className="font-semibold text-xs text-[#F3F5F9]">{act.action}</span>
                </div>
                <p className="text-xs text-[#A3ADBD]">{act.details}</p>
                <div className="flex items-center gap-2 text-[10px] text-[#778397] font-mono pt-1">
                  <span>Actor: <strong>{act.user}</strong> ({act.role})</span>
                  {act.targetId && <span>• Target: #{act.targetId}</span>}
                </div>
              </div>

              <span className="text-[10px] text-[#778397] font-mono shrink-0">
                {act.timestamp}
              </span>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
