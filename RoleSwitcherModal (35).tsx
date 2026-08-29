import React from 'react';
import { UserRole } from '../types';
import { USER_AVATARS } from '../data/initialData';

interface RoleSwitcherModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentRole: UserRole;
  onSelectRole: (role: UserRole) => void;
}

export const RoleSwitcherModal: React.FC<RoleSwitcherModalProps> = ({
  isOpen,
  onClose,
  currentRole,
  onSelectRole,
}) => {
  if (!isOpen) return null;

  const roles: {
    id: UserRole;
    title: string;
    description: string;
    avatar: string;
    features: string[];
  }[] = [
    {
      id: 'admin',
      title: 'Administrator',
      description: 'Institutional metrics, department distribution, server load alerts, compliance oversight.',
      avatar: USER_AVATARS.admin,
      features: ['Institutional Overview', 'Department Analytics', 'Audit Log Monitoring', 'Export Reports'],
    },
    {
      id: 'faculty',
      title: 'Faculty Evaluator',
      description: 'Review project submissions, score rubrics interactively across 4 parameters, submit feedback.',
      avatar: USER_AVATARS.faculty,
      features: ['Review Queue', 'Interactive Rubric Sliders', 'Draft & Submit Evaluations', 'Direct Approvals'],
    },
    {
      id: 'student',
      title: 'Student Researcher',
      description: 'Manage personal research repositories, track milestone deadlines, view peer reviews & commits.',
      avatar: USER_AVATARS.student,
      features: ['My Projects View', 'Phase 1-6 Progress Bars', 'Next Deadline Checklist', 'Citation & Commit Stats'],
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <div
        id="modal-role-switcher"
        className="bg-white border border-[#e5e5e5] rounded-xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-150"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#e5e5e5] bg-[#f5f5f5] flex justify-between items-center">
          <div>
            <h3 className="text-[18px] font-bold text-[#0a0a0a]">APRS Role Switcher</h3>
            <p className="text-[12px] text-[#565555]">Switch perspective to test role-specific workflows</p>
          </div>
          <button
            onClick={onClose}
            className="text-[#737686] hover:text-[#0a0a0a] p-1 rounded-md transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Roles List */}
        <div className="p-6 space-y-3 max-h-[70vh] overflow-y-auto">
          {roles.map((r) => {
            const isSelected = currentRole === r.id;
            return (
              <div
                key={r.id}
                onClick={() => {
                  onSelectRole(r.id);
                  onClose();
                }}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-4 ${
                  isSelected
                    ? 'border-[#0a0a0a] bg-[#f9f9f9] shadow-xs ring-1 ring-[#0a0a0a]'
                    : 'border-[#e5e5e5] hover:bg-[#f9f9f9]'
                }`}
              >
                <img
                  src={r.avatar}
                  alt={r.title}
                  className="w-12 h-12 rounded-full object-cover border border-[#e5e5e5] shrink-0 mt-0.5"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="text-[15px] font-bold text-[#0a0a0a]">{r.title}</h4>
                    {isSelected && (
                      <span className="text-[11px] font-mono font-semibold bg-[#dbe1ff] text-[#00174b] px-2 py-0.5 rounded-full">
                        Current View
                      </span>
                    )}
                  </div>
                  <p className="text-[12px] text-[#565555] mt-1 leading-snug">{r.description}</p>
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {r.features.map((f, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] bg-white text-[#171717] px-2 py-0.5 rounded border border-[#e5e5e5]"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-[#e5e5e5] bg-[#f5f5f5] flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-white border border-[#e5e5e5] text-[#171717] rounded-lg text-[13px] font-medium hover:bg-[#f5f5f5] transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
