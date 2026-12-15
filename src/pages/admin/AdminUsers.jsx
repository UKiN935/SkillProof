import React, { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { useAuthDemo } from '../../context/AuthDemoContext';
import { AppShell } from '../../components/layout/AppShell';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { Badge } from '../../components/common/Badge';
import { Search, UserCheck, Shield, ExternalLink } from 'lucide-react';

export function AdminUsers() {
  const { candidates } = useAppData();
  const { demoUsers } = useAuthDemo();

  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [selectedUser, setSelectedUser] = useState(null);

  // Combine candidates with reviewers & admins for directory table
  const allAccounts = [
    ...candidates.map(c => ({
      id: c.id,
      name: c.name,
      email: c.email,
      role: 'Candidate',
      avatar: c.avatar,
      status: 'Active',
      joinedDate: c.joinedDate || '2025-01-15',
      headline: c.headline,
      skills: c.skills
    })),
    {
      id: 'rev-1',
      name: 'Jordan Lee',
      email: 'jordan.lee@demo.skillproof.dev',
      role: 'Reviewer',
      avatar: demoUsers.Reviewer.avatar,
      status: 'Active',
      joinedDate: '2025-01-02',
      headline: 'Principal Distributed Systems Architect',
      skills: ['Go', 'Raft', 'Rust', 'Kubernetes']
    },
    {
      id: 'rev-2',
      name: 'Taylor Brooks',
      email: 'taylor.brooks@demo.skillproof.dev',
      role: 'Reviewer',
      avatar: demoUsers.Recruiter.avatar,
      status: 'Active',
      joinedDate: '2025-01-10',
      headline: 'Staff Performance Lead',
      skills: ['React', 'TypeScript', 'WebGL', 'Wasm']
    },
    {
      id: 'admin-1',
      name: 'Demo Admin',
      email: 'admin@demo.skillproof.dev',
      role: 'Admin',
      avatar: demoUsers.Admin.avatar,
      status: 'Active',
      joinedDate: '2025-01-01',
      headline: 'Platform Moderator',
      skills: ['Platform Governance', 'Audit Trail']
    }
  ];

  const filtered = allAccounts.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.headline.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === 'All' || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  return (
    <AppShell pageTitle="User Accounts">
      <div className="space-y-6 text-left">
        <div>
          <h1 className="text-2xl font-bold text-[#F3F5F9]">User Accounts Directory</h1>
          <p className="text-xs text-[#778397] mt-0.5">
            Audit registered candidates, reviewers, and administrative roles.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="p-4 rounded-xl bg-[#11151D] border border-[#252C39] flex flex-col sm:flex-row items-center gap-3">
          <div className="relative w-full sm:flex-1">
            <Search className="w-4 h-4 text-[#778397] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search users by name, email, or role..."
              className="w-full bg-[#171C26] border border-[#252C39] rounded-lg pl-9 pr-4 py-1.5 text-xs text-[#F3F5F9] placeholder-[#778397] outline-none"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="bg-[#171C26] border border-[#252C39] rounded-lg px-3 py-1.5 text-xs text-[#F3F5F9] outline-none cursor-pointer w-full sm:w-auto"
            >
              <option value="All">All Roles</option>
              <option value="Candidate">Candidate</option>
              <option value="Reviewer">Reviewer</option>
              <option value="Admin">Administrator</option>
            </select>
          </div>
        </div>

        {/* Users Table */}
        <div className="overflow-x-auto rounded-xl border border-[#252C39] bg-[#11151D]">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#171C26] border-b border-[#252C39] text-[#778397] font-mono uppercase text-[10px]">
              <tr>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Registered</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#252C39] text-[#F3F5F9]">
              {filtered.map(user => (
                <tr key={user.id} className="hover:bg-[#171C26]/50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-lg object-cover" />
                      <div>
                        <div className="font-semibold text-xs">{user.name}</div>
                        <div className="text-[10px] text-[#778397]">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={user.role === 'Admin' ? 'error' : user.role === 'Reviewer' ? 'violet' : 'blue'} size="xs">
                      {user.role}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-[#55C99A] font-mono text-[11px]">
                    ● Active
                  </td>
                  <td className="px-4 py-3 text-[#778397] font-mono">{user.joinedDate}</td>
                  <td className="px-4 py-3 text-right">
                    <Button size="xs" variant="ghost" onClick={() => setSelectedUser(user)}>
                      Inspect
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* User Details Modal */}
        {selectedUser && (
          <Modal
            isOpen={!!selectedUser}
            onClose={() => setSelectedUser(null)}
            title={`Account Details: ${selectedUser.name}`}
            description="Demonstration persona record and permissions."
            footer={
              <Button variant="ghost" onClick={() => setSelectedUser(null)}>
                Close
              </Button>
            }
          >
            <div className="space-y-4 text-xs">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#0D1017]">
                <img src={selectedUser.avatar} alt={selectedUser.name} className="w-12 h-12 rounded-xl object-cover" />
                <div>
                  <h4 className="font-bold text-sm text-[#F3F5F9]">{selectedUser.name}</h4>
                  <p className="text-[#A3ADBD]">{selectedUser.headline}</p>
                  <p className="text-[#778397] font-mono text-[10px]">{selectedUser.email}</p>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-[#778397] uppercase font-bold text-[10px]">Technical Skills</span>
                <div className="flex flex-wrap gap-1">
                  {(selectedUser.skills || []).map(s => (
                    <span key={s} className="px-2 py-0.5 rounded bg-[#171C26] text-[#A3ADBD] font-mono text-[11px]">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Modal>
        )}
      </div>
    </AppShell>
  );
}
