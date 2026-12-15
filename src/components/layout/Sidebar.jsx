import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuthDemo } from '../../context/AuthDemoContext';
import { useNotifications } from '../../context/NotificationContext';
import { useTheme } from '../../context/ThemeContext';
import {
  Shield,
  LayoutDashboard,
  User,
  FolderGit2,
  PlusCircle,
  FileCheck2,
  FileText,
  Settings,
  Bell,
  Sun,
  Moon,
  Users,
  GitCompare,
  Bookmark,
  CheckSquare,
  HelpCircle,
  Layers,
  Activity,
  LogOut,
  ChevronRight
} from 'lucide-react';

export function Sidebar({ collapsed = false, onToggleCollapse }) {
  const { currentUser, currentRole, switchRole } = useAuthDemo();
  const { unreadCount } = useNotifications();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();

  // Navigation configurations per role
  const navConfigs = {
    Candidate: [
      { label: "Dashboard", path: "/candidate", icon: LayoutDashboard },
      { label: "My Profile", path: "/candidate/profile", icon: User },
      { label: "My Projects", path: "/candidate/projects", icon: FolderGit2 },
      { label: "Submit Project", path: "/candidate/projects/new", icon: PlusCircle },
      { label: "Assessments", path: "/candidate/assessments", icon: FileCheck2 },
      { label: "Evaluation Reports", path: "/candidate/reports", icon: FileText },
      { label: "Settings", path: "/candidate/settings", icon: Settings },
    ],
    Reviewer: [
      { label: "Dashboard", path: "/reviewer", icon: LayoutDashboard },
      { label: "Assignments Queue", path: "/reviewer/assignments", icon: CheckSquare },
      { label: "Review Workspace", path: "/reviewer/reviews/rev-item-1", icon: FileCheck2 },
      { label: "Question Bank", path: "/reviewer/questions", icon: HelpCircle },
      { label: "Published Reports", path: "/reviewer/reports", icon: FileText },
      { label: "Settings", path: "/settings", icon: Settings },
    ],
    Recruiter: [
      { label: "Dashboard", path: "/recruiter", icon: LayoutDashboard },
      { label: "Candidate Directory", path: "/recruiter/candidates", icon: Users },
      { label: "Talent Comparison", path: "/recruiter/compare", icon: GitCompare },
      { label: "Saved Candidates", path: "/recruiter/saved", icon: Bookmark },
      { label: "Verified Reports", path: "/recruiter/reports", icon: FileText },
      { label: "Settings", path: "/settings", icon: Settings },
    ],
    Admin: [
      { label: "Admin Overview", path: "/admin", icon: LayoutDashboard },
      { label: "User Accounts", path: "/admin/users", icon: Users },
      { label: "Project Audit", path: "/admin/projects", icon: FolderGit2 },
      { label: "Review Moderation", path: "/admin/reviews", icon: FileCheck2 },
      { label: "System Activity", path: "/admin/activity", icon: Activity },
      { label: "Settings", path: "/settings", icon: Settings },
    ]
  };

  const navLinks = navConfigs[currentRole] || navConfigs.Candidate;

  return (
    <aside
      className={`h-screen sticky top-0 bg-[#0D1017] border-r border-[#252C39] flex flex-col justify-between transition-all duration-200 z-30 select-none ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Top Header */}
      <div className="p-4 border-b border-[#252C39]">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#6487FF] via-[#7998FF] to-[#A78BFA] flex items-center justify-center text-white flex-shrink-0 shadow-md shadow-[#6487FF]/20">
            <Shield className="w-4 h-4 fill-white/20" />
          </div>
          {!collapsed && (
            <div className="flex flex-col text-left overflow-hidden">
              <span className="font-bold text-sm tracking-tight text-[#F3F5F9] font-mono truncate">
                SkillProof<span className="text-[#6487FF]">.</span>
              </span>
              <span className="text-[10px] text-[#778397] font-mono tracking-wider -mt-0.5">
                {currentRole.toUpperCase()} OS
              </span>
            </div>
          )}
        </Link>
      </div>

      {/* Main Navigation Links */}
      <div className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {!collapsed && (
          <div className="px-3 pb-2 text-[10px] font-semibold text-[#778397] uppercase tracking-wider text-left">
            Workspace
          </div>
        )}

        {navLinks.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-[#171C26] text-[#6487FF] font-semibold border border-[#6487FF]/25 shadow-xs'
                    : 'text-[#A3ADBD] hover:text-[#F3F5F9] hover:bg-[#11151D]'
                } ${collapsed ? 'justify-center' : ''}`
              }
              title={collapsed ? item.label : undefined}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </NavLink>
          );
        })}

        {/* Shared Section */}
        <div className="pt-4 mt-4 border-t border-[#252C39]">
          {!collapsed && (
            <div className="px-3 pb-2 text-[10px] font-semibold text-[#778397] uppercase tracking-wider text-left">
              System
            </div>
          )}

          <NavLink
            to="/notifications"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                isActive
                  ? 'bg-[#171C26] text-[#6487FF] font-semibold border border-[#6487FF]/25'
                  : 'text-[#A3ADBD] hover:text-[#F3F5F9] hover:bg-[#11151D]'
              } ${collapsed ? 'justify-center' : ''}`
            }
            title={collapsed ? "Notifications" : undefined}
          >
            <div className="relative">
              <Bell className="w-4 h-4 flex-shrink-0" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#6487FF] animate-pulse" />
              )}
            </div>
            {!collapsed && (
              <div className="flex items-center justify-between flex-1">
                <span>Notifications</span>
                {unreadCount > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full bg-[#6487FF]/20 text-[#6487FF] text-[10px] font-mono font-bold">
                    {unreadCount}
                  </span>
                )}
              </div>
            )}
          </NavLink>
        </div>
      </div>

      {/* User Footer Profile & Settings */}
      <div className="p-3 border-t border-[#252C39] bg-[#0A0D13]">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <img
              src={currentUser?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250"}
              alt={currentUser?.name}
              className="w-8 h-8 rounded-lg object-cover border border-[#252C39] flex-shrink-0"
            />
            {!collapsed && (
              <div className="text-left overflow-hidden">
                <div className="text-xs font-semibold text-[#F3F5F9] truncate">
                  {currentUser?.name || "Demo User"}
                </div>
                <div className="text-[10px] text-[#778397] truncate">
                  {currentUser?.role || "Candidate"}
                </div>
              </div>
            )}
          </div>

          {!collapsed && (
            <button
              onClick={toggleTheme}
              className="p-1.5 rounded-lg text-[#778397] hover:text-[#F3F5F9] hover:bg-[#171C26] transition-colors"
              title={isDark ? "Switch to light theme" : "Switch to dark theme"}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
