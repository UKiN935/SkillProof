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

export function CandidateSettings() {
  const { currentUser, logout } = useAuthDemo();
  const { resetDemoData } = useAppData();
  const { isDark, toggleTheme } = useTheme();
  const { addToast } = useToast();

  const [showResetModal, setShowResetModal] = useState(false);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [reviewerNotifs, setReviewerNotifs] = useState(true);

  const handleResetConfirm = () => {
    resetDemoData();
    addToast({
      title: "Demonstration Data Reset",
      message: "State restored to fresh initial demonstration data.",
      type: "success"
    });
  };

  return (
    <AppShell pageTitle="Settings">
      <div className="max-w-3xl mx-auto space-y-6 text-left">
        <div>
          <h1 className="text-2xl font-bold text-[#F3F5F9]">Workspace Settings</h1>
          <p className="text-xs text-[#778397] mt-0.5">
            Configure appearance, notification preferences, and local prototype state.
          </p>
        </div>

        {/* Appearance Section */}
        <div className="p-6 rounded-2xl bg-[#11151D] border border-[#252C39] space-y-4">
          <h3 className="text-sm font-semibold text-[#F3F5F9] flex items-center gap-2">
            {isDark ? <Moon className="w-4 h-4 text-[#6487FF]" /> : <Sun className="w-4 h-4 text-[#E7B96A]" />}
            Interface Appearance
          </h3>
          <p className="text-xs text-[#A3ADBD]">
            Select between modern Near-Black Dark mode and clean Cool-White Light mode.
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

        {/* Notifications Preference */}
        <div className="p-6 rounded-2xl bg-[#11151D] border border-[#252C39] space-y-4">
          <h3 className="text-sm font-semibold text-[#F3F5F9] flex items-center gap-2">
            <Bell className="w-4 h-4 text-[#6487FF]" />
            Local Notification Preferences
          </h3>
          <div className="space-y-3 text-xs">
            <label className="flex items-center justify-between p-3 rounded-xl bg-[#0D1017] border border-[#252C39] cursor-pointer">
              <span className="text-[#F3F5F9]">Notify me when a reviewer posts a technical question</span>
              <input
                type="checkbox"
                checked={reviewerNotifs}
                onChange={(e) => setReviewerNotifs(e.target.checked)}
                className="rounded bg-[#11151D] border-[#252C39] text-[#6487FF]"
              />
            </label>
            <label className="flex items-center justify-between p-3 rounded-xl bg-[#0D1017] border border-[#252C39] cursor-pointer">
              <span className="text-[#F3F5F9]">Notify me when an evaluation report is published</span>
              <input
                type="checkbox"
                checked={emailAlerts}
                onChange={(e) => setEmailAlerts(e.target.checked)}
                className="rounded bg-[#11151D] border-[#252C39] text-[#6487FF]"
              />
            </label>
          </div>
        </div>

        {/* Simulated Account Information */}
        <div className="p-6 rounded-2xl bg-[#11151D] border border-[#252C39] space-y-4">
          <h3 className="text-sm font-semibold text-[#F3F5F9] flex items-center gap-2">
            <User className="w-4 h-4 text-[#6487FF]" />
            Demonstration Identity
          </h3>
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <span className="text-[#778397]">Active Persona</span>
              <div className="font-semibold text-[#F3F5F9] mt-0.5">{currentUser?.name}</div>
            </div>
            <div>
              <span className="text-[#778397]">Email</span>
              <div className="font-mono text-[#F3F5F9] mt-0.5">{currentUser?.email}</div>
            </div>
            <div>
              <span className="text-[#778397]">Role</span>
              <div className="font-semibold text-[#6487FF] mt-0.5">{currentUser?.role}</div>
            </div>
            <div>
              <span className="text-[#778397]">Storage Engine</span>
              <div className="text-[#A3ADBD] mt-0.5">Local Browser Storage (Non-Sensitive)</div>
            </div>
          </div>
        </div>

        {/* Danger Zone: Reset Data */}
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

        {/* Confirmation Modal */}
        <ConfirmationModal
          isOpen={showResetModal}
          onClose={() => setShowResetModal(false)}
          onConfirm={handleResetConfirm}
          title="Reset All Demo State?"
          message="This will re-initialize candidate submissions, reviewer scores, and notifications from factory defaults."
          confirmLabel="Reset Data"
          confirmVariant="danger"
        />
      </div>
    </AppShell>
  );
}
