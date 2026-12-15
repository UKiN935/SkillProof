import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAuthDemo } from '../../context/AuthDemoContext';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../components/common/Toast';
import { AppShell } from '../../components/layout/AppShell';
import { ProjectCard } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { StatusBadge, Badge } from '../../components/common/Badge';
import { ConfirmationModal } from '../../components/common/Modal';
import { EmptyState } from '../../components/common/Breadcrumbs';
import {
  FolderGit2,
  PlusCircle,
  Search,
  SlidersHorizontal,
  LayoutGrid,
  List,
  ExternalLink,
  Trash2,
  Edit,
  ArrowUpDown
} from 'lucide-react';
import { Github } from '../../components/common/Icons';

export function MyProjects() {
  const { currentUser } = useAuthDemo();
  const { projects, deleteProject } = useAppData();
  const { addToast } = useToast();

  const candidateId = currentUser?.candidateId || "cand-1";
  const myProjects = useMemo(() => {
    return projects.filter(p => p.candidateId === candidateId);
  }, [projects, candidateId]);

  // Filters & State
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortBy, setSortBy] = useState('updated');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'table'

  // Delete modal state
  const [projectToDelete, setProjectToDelete] = useState(null);

  // Filtered & Sorted
  const filteredProjects = useMemo(() => {
    return myProjects.filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase()) ||
        p.technologies.some(t => t.toLowerCase().includes(search.toLowerCase()));

      const matchesStatus = statusFilter === 'All' || p.status.toLowerCase() === statusFilter.toLowerCase();
      const matchesCategory = categoryFilter === 'All' || p.category.toLowerCase() === categoryFilter.toLowerCase();

      return matchesSearch && matchesStatus && matchesCategory;
    }).sort((a, b) => {
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      return new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0);
    });
  }, [myProjects, search, statusFilter, categoryFilter, sortBy]);

  const handleDeleteConfirm = () => {
    if (projectToDelete) {
      deleteProject(projectToDelete.id);
      addToast({
        title: "Project Deleted",
        message: `'${projectToDelete.title}' has been removed.`,
        type: "info"
      });
      setProjectToDelete(null);
    }
  };

  const categories = ['All', 'Systems', 'Full-stack', 'Frontend', 'Backend', 'Machine Learning', 'Mobile', 'Developer Tools'];
  const statuses = ['All', 'Draft', 'Submitted', 'Under Review', 'Changes Requested', 'Reviewed'];

  return (
    <AppShell pageTitle="My Projects">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#F3F5F9]">My Technical Projects</h1>
            <p className="text-xs text-[#778397] mt-0.5">
              Manage your engineering submissions, linked repositories, and assessment statuses.
            </p>
          </div>
          <Link to="/candidate/projects/new">
            <Button variant="primary" icon={PlusCircle}>
              New Project
            </Button>
          </Link>
        </div>

        {/* Filter & Search Bar */}
        <div className="p-4 rounded-xl bg-[#11151D] border border-[#252C39] space-y-3">
          <div className="flex flex-col md:flex-row items-center gap-3">
            {/* Search */}
            <div className="relative w-full md:flex-1">
              <Search className="w-4 h-4 text-[#778397] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search projects by title, description, or technology..."
                className="w-full bg-[#171C26] border border-[#252C39] rounded-lg pl-9 pr-4 py-1.5 text-xs text-[#F3F5F9] placeholder-[#778397] focus:border-[#6487FF] outline-none"
              />
            </div>

            {/* Sort & View Mode */}
            <div className="flex items-center gap-2 w-full md:w-auto justify-between md:justify-end">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#171C26] border border-[#252C39] rounded-lg px-2.5 py-1.5 text-xs text-[#F3F5F9] outline-none cursor-pointer"
              >
                <option value="updated">Recently Updated</option>
                <option value="title">Alphabetical (Title)</option>
              </select>

              <div className="flex items-center bg-[#171C26] p-0.5 rounded-lg border border-[#252C39]">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-[#11151D] text-[#6487FF]' : 'text-[#778397] hover:text-[#F3F5F9]'}`}
                  title="Grid View"
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setViewMode('table')}
                  className={`p-1.5 rounded ${viewMode === 'table' ? 'bg-[#11151D] text-[#6487FF]' : 'text-[#778397] hover:text-[#F3F5F9]'}`}
                  title="Table View"
                >
                  <List className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Filter Chips */}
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

            <div className="hidden sm:block h-4 w-px bg-[#252C39] mx-1" />

            <span className="text-[11px] text-[#778397] font-medium mr-1 hidden sm:inline">Category:</span>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-[#171C26] border border-[#252C39] rounded-md px-2 py-0.5 text-xs text-[#A3ADBD] outline-none cursor-pointer"
            >
              {categories.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>

            {(search || statusFilter !== 'All' || categoryFilter !== 'All') && (
              <button
                onClick={() => {
                  setSearch('');
                  setStatusFilter('All');
                  setCategoryFilter('All');
                }}
                className="text-[11px] text-[#6487FF] hover:underline ml-auto"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {/* Results Counter */}
        <div className="text-xs text-[#778397]">
          Showing {filteredProjects.length} of {myProjects.length} project(s)
        </div>

        {/* Content View: Grid or Table */}
        {filteredProjects.length > 0 ? (
          viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredProjects.map(project => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onDelete={() => setProjectToDelete(project)}
                />
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-[#252C39] bg-[#11151D]">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#171C26] border-b border-[#252C39] text-[#778397] font-mono uppercase text-[10px]">
                  <tr>
                    <th className="px-4 py-3">Project Title</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Technologies</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Updated</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#252C39] text-[#F3F5F9]">
                  {filteredProjects.map(proj => (
                    <tr key={proj.id} className="hover:bg-[#171C26]/50 transition-colors">
                      <td className="px-4 py-3 font-medium">
                        <Link to={`/candidate/projects/${proj.id}`} className="hover:text-[#6487FF]">
                          {proj.title}
                        </Link>
                      </td>
                      <td className="px-4 py-3 text-[#A3ADBD]">{proj.category}</td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1 flex-wrap">
                          {proj.technologies.slice(0, 3).map(t => (
                            <span key={t} className="px-1.5 py-0.2 rounded bg-[#171C26] text-[10px] text-[#A3ADBD]">
                              {t}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={proj.status} />
                      </td>
                      <td className="px-4 py-3 text-[#778397]">{proj.updatedAt || proj.submittedAt}</td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link to={`/candidate/projects/${proj.id}`}>
                            <Button size="xs" variant="ghost">
                              View
                            </Button>
                          </Link>
                          {proj.status === 'Draft' && (
                            <button
                              onClick={() => setProjectToDelete(proj)}
                              className="p-1 rounded text-[#778397] hover:text-[#F07883]"
                              title="Delete Draft"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        ) : (
          <EmptyState
            icon={FolderGit2}
            title="No matching projects"
            description="Try clearing your search query or filters, or submit a new project to demonstrate your engineering skills."
            actionLabel="Submit New Project"
            onAction={() => window.location.href = '#/candidate/projects/new'}
          />
        )}

        {/* Delete Confirmation Modal */}
        <ConfirmationModal
          isOpen={!!projectToDelete}
          onClose={() => setProjectToDelete(null)}
          onConfirm={handleDeleteConfirm}
          title="Delete Project Draft?"
          message={`Are you sure you want to delete '${projectToDelete?.title}'? This action cannot be undone.`}
          confirmLabel="Delete Draft"
          confirmVariant="danger"
        />
      </div>
    </AppShell>
  );
}
