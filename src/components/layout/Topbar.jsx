import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthDemo } from '../../context/AuthDemoContext';
import { useNotifications } from '../../context/NotificationContext';
import { useAppData } from '../../context/AppDataContext';
import { useTheme } from '../../context/ThemeContext';
import {
  Search,
  Bell,
  Sun,
  Moon,
  ChevronDown,
  UserCheck,
  CheckCircle2,
  ExternalLink,
  Shield,
  Menu,
  X,
  FileText,
  FolderGit2
} from 'lucide-react';

export function Topbar({ onToggleMobileSidebar, pageTitle }) {
  const { currentUser, currentRole, switchRole } = useAuthDemo();
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const { candidates, projects, reports } = useAppData();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();

  // Search states
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [showNotifMenu, setShowNotifMenu] = useState(false);
  const [showRoleMenu, setShowRoleMenu] = useState(false);

  const notifRef = useRef(null);
  const roleRef = useRef(null);

  // Close menus on click outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setShowNotifMenu(false);
      }
      if (roleRef.current && !roleRef.current.contains(e.target)) {
        setShowRoleMenu(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Quick search matching
  const matchingCandidates = searchQuery.trim().length > 1
    ? candidates.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))).slice(0, 3)
    : [];

  const matchingProjects = searchQuery.trim().length > 1
    ? projects.filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 3)
    : [];

  const hasSearchResults = matchingCandidates.length > 0 || matchingProjects.length > 0;

  return (
    <header className="h-14 border-b border-[#252C39] bg-[#090B10]/90 backdrop-blur-md sticky top-0 z-20 px-4 sm:px-6 flex items-center justify-between gap-4 no-print select-none">
      <div className="flex items-center gap-3">
        {onToggleMobileSidebar && (
          <button
            onClick={onToggleMobileSidebar}
            className="md:hidden p-1.5 rounded-lg text-[#A3ADBD] hover:text-[#F3F5F9] hover:bg-[#171C26] border border-[#252C39]"
          >
            <Menu className="w-4 h-4" />
          </button>
        )}
        <div className="text-sm font-semibold text-[#F3F5F9] truncate hidden sm:block">
          {pageTitle || "SkillProof Workspace"}
        </div>
      </div>

      {/* Global Search Bar */}
      <div className="flex-1 max-w-md relative">
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-[#778397] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            placeholder="Search candidates, skills, or projects..."
            className="w-full bg-[#11151D] border border-[#252C39] focus:border-[#6487FF] rounded-lg pl-8 pr-4 py-1.5 text-xs text-[#F3F5F9] placeholder-[#778397] outline-none transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#778397] hover:text-white"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>

        {/* Search Results Dropdown */}
        {searchFocused && searchQuery.trim().length > 1 && (
          <div
            className="absolute left-0 right-0 mt-1 bg-[#171C26] border border-[#343D4D] rounded-xl shadow-2xl p-2 z-50 text-left text-xs max-h-80 overflow-y-auto"
            onMouseDown={(e) => e.preventDefault()}
          >
            {hasSearchResults ? (
              <>
                {matchingCandidates.length > 0 && (
                  <div className="mb-2">
                    <div className="px-2 py-1 text-[10px] uppercase font-bold text-[#778397]">
                      Candidates
                    </div>
                    {matchingCandidates.map(c => (
                      <div
                        key={c.id}
                        onClick={() => {
                          navigate(`/candidates/${c.id}`);
                          setSearchQuery('');
                          setSearchFocused(false);
                        }}
                        className="flex items-center gap-2.5 px-2 py-1.5 rounded-lg hover:bg-[#1C2330] cursor-pointer text-[#F3F5F9]"
                      >
                        <img src={c.avatar} alt={c.name} className="w-6 h-6 rounded-full object-cover" />
                        <div>
                          <div className="font-medium">{c.name}</div>
                          <div className="text-[10px] text-[#A3ADBD]">{c.headline}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {matchingProjects.length > 0 && (
                  <div>
                    <div className="px-2 py-1 text-[10px] uppercase font-bold text-[#778397]">
                      Projects
                    </div>
                    {matchingProjects.map(p => (
                      <div
                        key={p.id}
                        onClick={() => {
                          navigate(`/candidate/projects/${p.id}`);
                          setSearchQuery('');
                          setSearchFocused(false);
                        }}
                        className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-[#1C2330] cursor-pointer text-[#F3F5F9]"
                      >
                        <FolderGit2 className="w-4 h-4 text-[#6487FF]" />
                        <span className="truncate">{p.title}</span>
                      </div>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="p-3 text-center text-[#778397]">
                No candidates or projects found for "{searchQuery}".
              </div>
            )}
          </div>
        )}
      </div>

      {/* Topbar Right Controls */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Role Switcher Pill */}
        <div className="relative" ref={roleRef}>
          <button
            onClick={() => setShowRoleMenu(!showRoleMenu)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#11151D] border border-[#252C39] hover:border-[#343D4D] text-xs font-medium text-[#F3F5F9] transition-all"
          >
            <span className="w-2 h-2 rounded-full bg-[#6487FF]" />
            <span className="hidden sm:inline font-mono text-[11px] text-[#A3ADBD]">Role:</span>
            <span className="font-semibold text-xs">{currentRole}</span>
            <ChevronDown className="w-3 h-3 text-[#778397]" />
          </button>

          {showRoleMenu && (
            <div className="absolute right-0 mt-1 w-44 bg-[#171C26] border border-[#343D4D] rounded-xl shadow-2xl p-1 z-50 text-left text-xs">
              <div className="px-2 py-1 text-[10px] text-[#778397] font-semibold uppercase">
                Simulated Persona
              </div>
              {[
                { role: 'Candidate', label: 'Candidate (Alex)', path: '/candidate' },
                { role: 'Reviewer', label: 'Reviewer (Jordan)', path: '/reviewer' },
                { role: 'Recruiter', label: 'Recruiter (Taylor)', path: '/recruiter' },
                { role: 'Admin', label: 'Admin (Demo)', path: '/admin' }
              ].map(item => (
                <button
                  key={item.role}
                  onClick={() => {
                    switchRole(item.role);
                    setShowRoleMenu(false);
                    navigate(item.path);
                  }}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg transition-colors flex items-center justify-between ${
                    currentRole === item.role
                      ? 'bg-[#6487FF]/20 text-[#6487FF] font-semibold'
                      : 'text-[#A3ADBD] hover:bg-[#1C2330] hover:text-[#F3F5F9]'
                  }`}
                >
                  <span>{item.label}</span>
                  {currentRole === item.role && <CheckCircle2 className="w-3 h-3 text-[#6487FF]" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notifications Popover */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setShowNotifMenu(!showNotifMenu)}
            className="p-1.5 rounded-lg text-[#A3ADBD] hover:text-[#F3F5F9] hover:bg-[#171C26] transition-colors relative border border-[#252C39]"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#6487FF]" />
            )}
          </button>

          {showNotifMenu && (
            <div className="absolute right-0 mt-1 w-80 sm:w-96 bg-[#171C26] border border-[#343D4D] rounded-xl shadow-2xl p-3 z-50 text-left text-xs">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#252C39]">
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-[#F3F5F9]">Notifications</span>
                  {unreadCount > 0 && (
                    <span className="px-1.5 py-0.2 rounded-full bg-[#6487FF]/20 text-[#6487FF] text-[10px] font-mono">
                      {unreadCount} new
                    </span>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button
                    onClick={() => markAllAsRead()}
                    className="text-[11px] text-[#6487FF] hover:underline"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              <div className="space-y-2 max-h-64 overflow-y-auto">
                {notifications.slice(0, 5).map(n => (
                  <div
                    key={n.id}
                    onClick={() => {
                      markAsRead(n.id);
                      if (n.link) navigate(n.link);
                      setShowNotifMenu(false);
                    }}
                    className={`p-2 rounded-lg cursor-pointer transition-colors ${
                      !n.read ? 'bg-[#11151D] border-l-2 border-[#6487FF]' : 'hover:bg-[#11151D]/60'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-1">
                      <span className="font-medium text-[#F3F5F9] text-xs">{n.title}</span>
                      <span className="text-[10px] text-[#778397] shrink-0">{n.timestamp}</span>
                    </div>
                    <p className="text-[11px] text-[#A3ADBD] mt-0.5 line-clamp-2">{n.message}</p>
                  </div>
                ))}
              </div>

              <div className="pt-2 mt-2 border-t border-[#252C39] text-center">
                <Link
                  to="/notifications"
                  onClick={() => setShowNotifMenu(false)}
                  className="text-xs text-[#6487FF] hover:underline"
                >
                  View all notifications
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-1.5 rounded-lg text-[#A3ADBD] hover:text-[#F3F5F9] hover:bg-[#171C26] transition-colors border border-[#252C39]"
          title={isDark ? "Switch to light theme" : "Switch to dark theme"}
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* User Avatar */}
        <Link to={currentRole === 'Candidate' ? '/candidate/profile' : '/settings'}>
          <img
            src={currentUser?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250"}
            alt={currentUser?.name}
            className="w-8 h-8 rounded-lg object-cover border border-[#252C39] hover:border-[#6487FF] transition-colors"
            title={`${currentUser?.name} (${currentRole})`}
          />
        </Link>
      </div>
    </header>
  );
}
