import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../components/common/Toast';
import { AppShell } from '../../components/layout/AppShell';
import { Button } from '../../components/common/Button';
import { StatusBadge, Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import { FolderGit2, Search, ExternalLink, ShieldCheck, Trash2 } from 'lucide-react';

export function AdminProjects() {
  const { projects, updateProject, deleteProject } = useAppData();
  const { addToast } = useToast();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered = projects.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.candidateName.toLowerCase().includes(search.toLowerCase()) ||
      p.technologies.some(t => t.toLowerCase().includes(search.toLowerCase()));
    const matchStatus = statusFilter === 'All' || p.status.toLowerCase() === statusFilter.toLowerCase();
    return matchSearch && matchStatus;
  });

  const handleModerateStatus = (projId, newStatus) => {
    updateProject(projId, { status: newStatus });
    addToast({
      title: "Project Moderated",
      message: `Status updated to ${newStatus}.`,
      type: "success"
    });
    if (selectedProject) {
      setSelectedProject(prev => ({ ...prev, status: newStatus }));
    }
  };

  return (
    <AppShell pageTitle="Project Moderation">
      <div className="space-y-6 text-left">
        <div>
          <h1 className="text-2xl font-bold text-[#F3F5F9]">Project Moderation & Integrity</h1>
          <p className="text-xs text-[#778397] mt-0.5">
            Audit and moderate submitted engineering project repositories and evidence claims.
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
              placeholder="Search projects by title, author, or tech..."
              className="w-full bg-[#171C26] border border-[#252C39] rounded-lg pl-9 pr-4 py-1.5 text-xs text-[#F3F5F9] placeholder-[#778397] outline-none"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-[#171C26] border border-[#252C39] rounded-lg px-3 py-1.5 text-xs text-[#F3F5F9] outline-none cursor-pointer w-full sm:w-auto"
            >
              <option value="All">All Statuses</option>
              <option value="Draft">Draft</option>
              <option value="Submitted">Submitted</option>
              <option value="Under Review">Under Review</option>
              <option value="Changes Requested">Changes Requested</option>
              <option value="Reviewed">Reviewed</option>
            </select>
          </div>
        </div>

        {/* Projects Table */}
        <div className="overflow-x-auto rounded-xl border border-[#252C39] bg-[#11151D]">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#171C26] border-b border-[#252C39] text-[#778397] font-mono uppercase text-[10px]">
              <tr>
                <th className="px-4 py-3">Project Title</th>
                <th className="px-4 py-3">Author</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Updated</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#252C39] text-[#F3F5F9]">
              {filtered.map(proj => (
                <tr key={proj.id} className="hover:bg-[#171C26]/50 transition-colors">
                  <td className="px-4 py-3 font-semibold">
                    <span className="hover:text-[#6487FF] cursor-pointer" onClick={() => setSelectedProject(proj)}>
                      {proj.title}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-[#A3ADBD]">{proj.candidateName}</td>
                  <td className="px-4 py-3">
                    <Badge variant="blue" size="xs">{proj.category}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={proj.status} />
                  </td>
                  <td className="px-4 py-3 text-[#778397] font-mono">{proj.updatedAt || proj.submittedAt}</td>
                  <td className="px-4 py-3 text-right">
                    <Button size="xs" variant="ghost" onClick={() => setSelectedProject(proj)}>
                      Moderate
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Moderation Detail Modal */}
        {selectedProject && (
          <Modal
            isOpen={!!selectedProject}
            onClose={() => setSelectedProject(null)}
            title={`Moderate Project: ${selectedProject.title}`}
            description="Audit project evidence links, author claims, and lifecycle status."
            footer={
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-2">
                  <Button
                    size="xs"
                    variant="outline"
                    onClick={() => handleModerateStatus(selectedProject.id, 'Under Review')}
                  >
                    Move to Under Review
                  </Button>
                  <Button
                    size="xs"
                    variant="success"
                    onClick={() => handleModerateStatus(selectedProject.id, 'Reviewed')}
                  >
                    Approve / Reviewed
                  </Button>
                </div>
                <Button variant="ghost" onClick={() => setSelectedProject(null)}>
                  Close
                </Button>
              </div>
            }
          >
            <div className="space-y-4 text-xs">
              <div>
                <span className="text-[#778397] uppercase font-bold text-[10px]">Description</span>
                <p className="text-[#A3ADBD] mt-1 leading-relaxed">{selectedProject.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 p-3 rounded-xl bg-[#0D1017]">
                <div>
                  <span className="text-[#778397]">Candidate</span>
                  <div className="font-semibold text-[#F3F5F9] mt-0.5">{selectedProject.candidateName}</div>
                </div>
                <div>
                  <span className="text-[#778397]">Category</span>
                  <div className="text-[#6487FF] font-semibold mt-0.5">{selectedProject.category}</div>
                </div>
              </div>

              {selectedProject.githubUrl && (
                <div>
                  <span className="text-[#778397] uppercase font-bold text-[10px]">GitHub Repository</span>
                  <div className="font-mono text-[#6487FF] mt-1 truncate">{selectedProject.githubUrl}</div>
                </div>
              )}
            </div>
          </Modal>
        )}
      </div>
    </AppShell>
  );
}
