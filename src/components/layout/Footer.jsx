import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Heart } from 'lucide-react';
import { Github } from '../common/Icons';

export function Footer() {
  return (
    <footer className="border-t border-[#252C39] bg-[#090B10] text-[#778397] text-xs py-12 px-4 sm:px-6 lg:px-8 no-print">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-8 mb-10 text-left">
        {/* Brand */}
        <div className="col-span-2">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 rounded-md bg-[#6487FF] flex items-center justify-center text-white">
              <Shield className="w-3.5 h-3.5 fill-white/20" />
            </div>
            <span className="font-bold text-sm tracking-tight text-[#F3F5F9] font-mono">
              SkillProof<span className="text-[#6487FF]">.</span>
            </span>
          </div>
          <p className="text-xs text-[#A3ADBD] max-w-sm leading-relaxed mb-4">
            Evidence-based skill verification platform organizing candidate projects, technical questions, reviewer assessments, and evaluation reports into one workspace.
          </p>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#171C26] border border-[#252C39] text-[11px] text-[#A3ADBD]">
            <span className="w-2 h-2 rounded-full bg-[#55C99A]" />
            Evidence OS Architecture v1.0
          </div>
        </div>

        {/* Column: For Candidates */}
        <div>
          <h4 className="font-semibold text-xs text-[#F3F5F9] uppercase tracking-wider mb-3">Candidates</h4>
          <ul className="space-y-2">
            <li><Link to="/candidate" className="hover:text-[#F3F5F9] transition-colors">Workspace</Link></li>
            <li><Link to="/candidate/profile" className="hover:text-[#F3F5F9] transition-colors">Portfolio Profile</Link></li>
            <li><Link to="/candidate/projects/new" className="hover:text-[#F3F5F9] transition-colors">Submit Project</Link></li>
            <li><Link to="/candidate/assessments" className="hover:text-[#F3F5F9] transition-colors">Technical Rubrics</Link></li>
            <li><Link to="/candidate/reports" className="hover:text-[#F3F5F9] transition-colors">Published Reports</Link></li>
          </ul>
        </div>

        {/* Column: For Reviewers */}
        <div>
          <h4 className="font-semibold text-xs text-[#F3F5F9] uppercase tracking-wider mb-3">Reviewers</h4>
          <ul className="space-y-2">
            <li><Link to="/reviewer" className="hover:text-[#F3F5F9] transition-colors">Dashboard</Link></li>
            <li><Link to="/reviewer/assignments" className="hover:text-[#F3F5F9] transition-colors">Queue Assignments</Link></li>
            <li><Link to="/reviewer/reviews/rev-item-1" className="hover:text-[#F3F5F9] transition-colors">Review Workspace</Link></li>
            <li><Link to="/reviewer/questions" className="hover:text-[#F3F5F9] transition-colors">Question Bank</Link></li>
            <li><Link to="/reviewer/reports" className="hover:text-[#F3F5F9] transition-colors">Published Records</Link></li>
          </ul>
        </div>

        {/* Column: For Recruiters & Admin */}
        <div>
          <h4 className="font-semibold text-xs text-[#F3F5F9] uppercase tracking-wider mb-3">Discovery</h4>
          <ul className="space-y-2">
            <li><Link to="/candidates" className="hover:text-[#F3F5F9] transition-colors">Candidate Directory</Link></li>
            <li><Link to="/recruiter/compare" className="hover:text-[#F3F5F9] transition-colors">Talent Compare</Link></li>
            <li><Link to="/recruiter/saved" className="hover:text-[#F3F5F9] transition-colors">Saved Candidates</Link></li>
            <li><Link to="/admin" className="hover:text-[#F3F5F9] transition-colors">Admin Moderation</Link></li>
            <li><Link to="/how-it-works" className="hover:text-[#F3F5F9] transition-colors">Methodology</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-[#252C39] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#778397]">
        <p>© 2026 SkillProof. Demonstration prototype for CSE project evaluation. All records simulated locally.</p>
        <div className="flex items-center gap-4">
          <Link to="/how-it-works" className="hover:text-[#F3F5F9]">Architecture</Link>
          <Link to="/settings" className="hover:text-[#F3F5F9]">Settings</Link>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-[#F3F5F9] flex items-center gap-1">
            <Github className="w-3.5 h-3.5" /> Source
          </a>
        </div>
      </div>
    </footer>
  );
}
