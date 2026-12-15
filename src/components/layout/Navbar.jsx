import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthDemo } from '../../context/AuthDemoContext';
import { useTheme } from '../../context/ThemeContext';
import { Button } from '../common/Button';
import { Shield, Sparkles, Sun, Moon, Menu, X, ArrowRight, UserCheck } from 'lucide-react';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { currentRole, switchRole } = useAuthDemo();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleQuickEnter = (role, path) => {
    switchRole(role);
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#252C39] bg-[#090B10]/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#6487FF] via-[#7998FF] to-[#A78BFA] flex items-center justify-center text-white shadow-md shadow-[#6487FF]/20 group-hover:scale-105 transition-transform">
            <Shield className="w-4 h-4 fill-white/20" />
          </div>
          <div className="flex flex-col text-left">
            <span className="font-bold text-base tracking-tight text-[#F3F5F9] font-mono">
              SkillProof<span className="text-[#6487FF]">.</span>
            </span>
            <span className="text-[10px] text-[#778397] font-medium tracking-wide -mt-1 hidden sm:block">
              EVIDENCE OS
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-[#A3ADBD]">
          <Link to="/how-it-works" className="hover:text-[#F3F5F9] transition-colors">
            How It Works
          </Link>
          <Link to="/candidates" className="hover:text-[#F3F5F9] transition-colors">
            Candidate Directory
          </Link>
          <button
            onClick={() => handleQuickEnter('Candidate', '/candidate')}
            className="hover:text-[#6487FF] transition-colors"
          >
            For Candidates
          </button>
          <button
            onClick={() => handleQuickEnter('Reviewer', '/reviewer')}
            className="hover:text-[#6487FF] transition-colors"
          >
            For Reviewers
          </button>
          <button
            onClick={() => handleQuickEnter('Recruiter', '/recruiter')}
            className="hover:text-[#6487FF] transition-colors"
          >
            For Recruiters
          </button>
        </nav>

        {/* Action Controls */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-[#A3ADBD] hover:text-[#F3F5F9] hover:bg-[#171C26] transition-colors border border-[#252C39]"
            title={isDark ? "Switch to light theme" : "Switch to dark theme"}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <Link to="/login">
            <Button variant="ghost" size="sm">
              Log In
            </Button>
          </Link>

          <Link to="/register">
            <Button variant="primary" size="sm" iconRight={ArrowRight}>
              Get Started
            </Button>
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 sm:hidden">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-[#A3ADBD] border border-[#252C39]"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-[#A3ADBD] hover:text-[#F3F5F9] hover:bg-[#171C26] border border-[#252C39]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#252C39] bg-[#0D1017] px-4 pt-3 pb-6 space-y-3 text-left">
          <Link
            to="/how-it-works"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm text-[#A3ADBD] hover:text-[#F3F5F9]"
          >
            How It Works
          </Link>
          <Link
            to="/candidates"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm text-[#A3ADBD] hover:text-[#F3F5F9]"
          >
            Candidate Directory
          </Link>
          <div className="pt-2 border-t border-[#252C39] space-y-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleQuickEnter('Candidate', '/candidate');
              }}
              className="w-full text-left py-1.5 text-xs font-medium text-[#A3ADBD] hover:text-[#6487FF]"
            >
              Candidate Workspace (Alex)
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleQuickEnter('Reviewer', '/reviewer');
              }}
              className="w-full text-left py-1.5 text-xs font-medium text-[#A3ADBD] hover:text-[#6487FF]"
            >
              Reviewer Workspace (Jordan)
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleQuickEnter('Recruiter', '/recruiter');
              }}
              className="w-full text-left py-1.5 text-xs font-medium text-[#A3ADBD] hover:text-[#6487FF]"
            >
              Recruiter Workspace (Taylor)
            </button>
          </div>
          <div className="pt-3 flex gap-2">
            <Link to="/login" className="flex-1" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="outline" size="sm" className="w-full">
                Log In
              </Button>
            </Link>
            <Link to="/register" className="flex-1" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="primary" size="sm" className="w-full">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
