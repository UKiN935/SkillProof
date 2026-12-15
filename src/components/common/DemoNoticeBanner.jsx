import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthDemo } from '../../context/AuthDemoContext';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from './Toast';
import { ConfirmationModal } from './Modal';
import { UserCheck, ShieldAlert, RotateCcw, Sparkles } from 'lucide-react';

export function DemoNoticeBanner() {
  const { currentRole, switchRole } = useAuthDemo();
  const { resetDemoData } = useAppData();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [showResetModal, setShowResetModal] = useState(false);

  const roles = [
    { name: 'Candidate', path: '/candidate', label: 'Candidate (Alex)' },
    { name: 'Reviewer', path: '/reviewer', label: 'Reviewer (Jordan)' },
    { name: 'Recruiter', path: '/recruiter', label: 'Recruiter (Taylor)' },
    { name: 'Admin', path: '/admin', label: 'Admin (Demo)' },
  ];

  const handleRoleSelect = (roleName, path) => {
    switchRole(roleName);
    addToast({
      title: `Switched to ${roleName} Mode`,
      message: `Now experiencing SkillProof as a ${roleName}.`,
      type: 'info'
    });
    navigate(path);
  };

  const handleResetConfirm = () => {
    resetDemoData();
    addToast({
      title: "Prototype Data Reset",
      message: "Demonstration state restored to fresh initial data.",
      type: "success"
    });
  };

  return (
    <>
      <div className="demo-bar bg-[#0D1017] border-b border-[#252C39] px-4 py-1.5 text-xs text-[#A3ADBD] flex flex-wrap items-center justify-between gap-3 select-none no-print">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#6487FF]/15 text-[#6487FF] font-mono text-[10px] font-bold uppercase tracking-wider border border-[#6487FF]/25">
            <Sparkles className="w-3 h-3" /> DEMO ENVIRONMENT
          </span>
          <span className="hidden md:inline text-[11px] text-[#778397]">
            Frontend prototype — accounts & data simulated locally.
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[11px] text-[#778397] font-medium hidden sm:inline">Switch Role:</span>
          <div className="flex items-center gap-1 bg-[#11151D] p-0.5 rounded-lg border border-[#252C39]">
            {roles.map(r => {
              const isActive = currentRole === r.name;
              return (
                <button
                  key={r.name}
                  onClick={() => handleRoleSelect(r.name, r.path)}
                  className={`px-2 py-0.5 rounded-md text-[11px] font-medium transition-all ${
                    isActive
                      ? 'bg-[#6487FF] text-white shadow-xs font-semibold'
                      : 'text-[#A3ADBD] hover:text-[#F3F5F9] hover:bg-[#171C26]'
                  }`}
                >
                  {r.label}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => setShowResetModal(true)}
            title="Reset demonstration data to fresh initial state"
            className="flex items-center gap-1 px-2 py-1 rounded text-[11px] text-[#778397] hover:text-[#F07883] hover:bg-[#171C26] transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span className="hidden sm:inline">Reset Demo</span>
          </button>
        </div>
      </div>

      <ConfirmationModal
        isOpen={showResetModal}
        onClose={() => setShowResetModal(false)}
        onConfirm={handleResetConfirm}
        title="Reset Demo Data?"
        message="This will reset all candidate projects, rubrics, reviewer scores, and notifications back to the initial prototype state."
        confirmLabel="Reset Everything"
        confirmVariant="danger"
      />
    </>
  );
}
