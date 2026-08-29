import React, { useState } from 'react';
import { UserRole, ThemeMode } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  userRole,
  setUserRole,
  theme,
  setTheme,
}) => {
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [rubricAutoCalc, setRubricAutoCalc] = useState(true);
  const [compactMode, setCompactMode] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    setSavedNotice(true);
    setTimeout(() => {
      setSavedNotice(false);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <div
        id="modal-settings"
        className="bg-white border border-[#e5e5e5] rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-150"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#e5e5e5] bg-[#f5f5f5] flex justify-between items-center">
          <div>
            <h3 className="text-[18px] font-bold text-[#0a0a0a]">Portal Preferences</h3>
            <p className="text-[12px] text-[#565555]">Configure theme, notifications and review workflow</p>
          </div>
          <button
            onClick={onClose}
            className="text-[#737686] hover:text-[#0a0a0a] p-1 rounded-md transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Form */}
        <div className="p-6 space-y-5 text-[14px]">
          {/* Theme Appearance Selector */}
          <div>
            <label className="block text-[13px] font-medium text-[#171717] mb-2">
              Theme Appearance
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                id="btn-settings-theme-light"
                onClick={() => setTheme('light')}
                className={`p-3 rounded-lg border text-center transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  theme === 'light'
                    ? 'border-[#0a0a0a] bg-[#f5f5f5] font-semibold text-[#0a0a0a] ring-1 ring-[#0a0a0a]'
                    : 'border-[#e5e5e5] text-[#565555] hover:bg-[#f9f9f9]'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">light_mode</span>
                <span>Light Mode</span>
              </button>

              <button
                type="button"
                id="btn-settings-theme-dark"
                onClick={() => setTheme('dark')}
                className={`p-3 rounded-lg border text-center transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  theme === 'dark'
                    ? 'border-[#0a0a0a] bg-[#f5f5f5] font-semibold text-[#0a0a0a] ring-1 ring-[#0a0a0a]'
                    : 'border-[#e5e5e5] text-[#565555] hover:bg-[#f9f9f9]'
                }`}
              >
                <span className="material-symbols-outlined text-[18px] text-[#f59e0b]">dark_mode</span>
                <span>Dark Mode</span>
              </button>
            </div>
          </div>

          {/* Active Persona Selection */}
          <div>
            <label className="block text-[13px] font-medium text-[#171717] mb-2">
              Primary Role
            </label>
            <select
              value={userRole}
              onChange={(e) => setUserRole(e.target.value as UserRole)}
              className="w-full border border-[#e5e5e5] rounded-lg px-3 py-2 text-[14px] text-[#0a0a0a] bg-white focus:border-[#171717] focus:outline-none"
            >
              <option value="admin">Administrator (Institutional Analytics)</option>
              <option value="faculty">Faculty Evaluator (Review Queue)</option>
              <option value="student">Student Researcher (My Projects)</option>
            </select>
          </div>

          <div className="space-y-3 pt-2">
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <p className="font-medium text-[#0a0a0a]">Real-Time Rubric Scoring</p>
                <p className="text-[12px] text-[#565555]">Dynamically recompute composite average on slider move</p>
              </div>
              <input
                type="checkbox"
                checked={rubricAutoCalc}
                onChange={(e) => setRubricAutoCalc(e.target.checked)}
                className="w-4 h-4 text-[#004ac6] rounded border-[#e5e5e5]"
              />
            </label>

            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <p className="font-medium text-[#0a0a0a]">Submission Email Alerts</p>
                <p className="text-[12px] text-[#565555]">Notify when proposals enter review queue</p>
              </div>
              <input
                type="checkbox"
                checked={emailAlerts}
                onChange={(e) => setEmailAlerts(e.target.checked)}
                className="w-4 h-4 text-[#004ac6] rounded border-[#e5e5e5]"
              />
            </label>

            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <p className="font-medium text-[#0a0a0a]">Compact Table Density</p>
                <p className="text-[12px] text-[#565555]">Reduce padding in review tables for large screens</p>
              </div>
              <input
                type="checkbox"
                checked={compactMode}
                onChange={(e) => setCompactMode(e.target.checked)}
                className="w-4 h-4 text-[#004ac6] rounded border-[#e5e5e5]"
              />
            </label>
          </div>

          {savedNotice && (
            <div className="p-2.5 bg-[#dcfce7] border border-[#bbf7d0] text-[#16a34a] rounded-lg text-[13px] font-medium text-center">
              Preferences saved!
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-[#e5e5e5] bg-[#f5f5f5] flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-1.5 border border-[#e5e5e5] text-[#171717] rounded-lg text-[13px] font-medium hover:bg-white transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-1.5 bg-[#0a0a0a] text-white rounded-lg text-[13px] font-medium hover:bg-[#171717] transition-colors cursor-pointer"
          >
            Save Preferences
          </button>
        </div>
      </div>
    </div>
  );
};
