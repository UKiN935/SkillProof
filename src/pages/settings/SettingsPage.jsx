import React, { useState } from 'react';
import { useAuthDemo } from '../../context/AuthDemoContext';
import { useAppData } from '../../context/AppDataContext';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../components/common/Toast';
import { AppShell } from '../../components/layout/AppShell';
import { Button } from '../../components/common/Button';
import { ConfirmationModal } from '../../components/common/Modal';
import {
  Settings,
  Sun,
  Moon,
  RotateCcw,
  User,
  Shield,
  Bell,
  CheckCircle2,
  Lock
} from 'lucide-react';

export function SettingsPage() {
  const { currentUser, switchRole } = useAuthDemo();
  const { resetDemoData } = useAppData();
  const { isDark, toggleTheme } = useTheme();
  const { addToast } = useToast();

  const [showResetModal, setShowResetModal] = useState(false);

  const handleResetConfirm = () => {
    resetDemoData();
    addToast({
      title: "Demonstration Data Reset",
      message: "Prototype state has been restored to clean defaults.",
      type: "success"
    });
  };

  return (
    <AppShell pageTitle="Settings">
      <div className="max-w-3xl mx-auto space-y-6 text-left">
        <div>
          <h1 className="text-2xl font-bold text-[#F3F5F9]">Global Workspace Settings</h1>
          <p className="text-xs text-[#778397] mt-0.5">
            Configure appearance, demonstration personas, and local storage state.
          </p>
        </div>

        {/* Theme Settings */}
        <div className="p-6 rounded-2xl bg-[#11151D] border border-[#252C39] space-y-4">
          <h3 className="text-sm font-semibold text-[#F3F5F9] flex items-center gap-2">
            {isDark ? <Moon className="w-4 h-4 text-[#6487FF]" /> : <Sun className="w-4 h-4 text-[#E7B96A]" />}
            Theme & Appearance
          </h3>
          <p className="text-xs text-[#A3ADBD]">
            Toggle between Near-Black Evidence OS dark mode and Cool-White light mode.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={() => { if (!isDark) toggleTheme(); }}
              className={`px-4 py-2 rounded-xl border text-xs font-medium flex items-center gap-2 transition-all ${
                isDark
                  ? 'bg-[#171C26] border-[#6487FF] text-[#F3F5F9]'
                  : 'bg-[#11151D] border-[#252C39] text-[#778397]'
              }`}
            >
              <Moon className="w-4 h-4 text-[#6487FF]" /> Dark Theme (Evidence OS)
            </button>
            <button
              onClick={() => { if (isDark) toggleTheme(); }}
              className={`px-4 py-2 rounded-xl border text-xs font-medium flex items-center gap-2 transition-all ${
                !isDark
                  ? 'bg-[#171C26] border-[#6487FF] text-[#F3F5F9]'
                  : 'bg-[#11151D] border-[#252C39] text-[#778397]'
              }`}
            >
              <Sun className="w-4 h-4 text-[#E7B96A]" /> Light Theme
            </button>
          </div>
        </div>

        {/* Persona Switcher */}
        <div className="p-6 rounded-2xl bg-[#11151D] border border-[#252C39] space-y-4">
          <h3 className="text-sm font-semibold text-[#F3F5F9] flex items-center gap-2">
            <User className="w-4 h-4 text-[#6487FF]" />
            Active Demonstration Persona
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            {[
              { role: 'Candidate', name: 'Alex Morgan' },
              { role: 'Reviewer', name: 'Jordan Lee' },
              { role: 'Recruiter', name: 'Taylor Brooks' },
              { role: 'Admin', name: 'Demo Admin' }
            ].map(p => (
              <button
                key={p.role}
                onClick={() => {
                  switchRole(p.role);
                  addToast({
                    title: `Switched to ${p.role}`,
                    message: `Now operating as ${p.name}.`,
                    type: "info"
                  });
                }}
                className={`p-3 rounded-xl border text-left transition-all ${
                  currentUser?.role === p.role
                    ? 'bg-[#171C26] border-[#6487FF] text-[#F3F5F9] shadow-xs'
                    : 'bg-[#0D1017] border-[#252C39] text-[#A3ADBD] hover:border-[#343D4D]'
                }`}
              >
                <div className="font-bold text-xs">{p.role}</div>
                <div className="text-[10px] text-[#778397] mt-0.5">{p.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Maintenance / Reset */}
        <div className="p-6 rounded-2xl bg-[#F07883]/5 border border-[#F07883]/20 space-y-4">
          <h3 className="text-sm font-semibold text-[#F07883]">
            Prototype Maintenance
          </h3>
          <p className="text-xs text-[#A3ADBD]">
            Clear all created projects, edited rubrics, and answered questions, returning the demonstration to initial defaults.
          </p>
          <Button
            variant="danger"
            size="sm"
            icon={RotateCcw}
            onClick={() => setShowResetModal(true)}
          >
            Reset Demonstration Data
          </Button>
        </div>

        <ConfirmationModal
          isOpen={showResetModal}
          onClose={() => setShowResetModal(false)}
          onConfirm={handleResetConfirm}
          title="Reset All Demo Data?"
          message="This will re-initialize all mock data back to factory prototype state."
          confirmLabel="Reset Everything"
          confirmVariant="danger"
        />
      </div>
    </AppShell>
  );
}
