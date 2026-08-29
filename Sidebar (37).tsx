import React from 'react';
import { NavView, UserRole, ThemeMode } from '../types';
import { INSTITUTION_LOGO } from '../data/initialData';

interface SidebarProps {
  currentView: NavView;
  setCurrentView: (view: NavView) => void;
  userRole: UserRole;
  onOpenNewProject: () => void;
  onOpenHelp: () => void;
  onOpenMentorRequest: () => void;
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  setCurrentView,
  userRole,
  onOpenNewProject,
  onOpenHelp,
  onOpenMentorRequest,
  isOpenMobile,
  onCloseMobile,
  theme,
  onToggleTheme,
}) => {
  const navItems: { id: NavView; label: string; icon: string; roleHint?: string }[] = [
    { id: 'projects', label: 'My Projects', icon: 'folder_open' },
    { id: 'queue', label: 'Review Queue', icon: 'rate_review' },
    { id: 'tracker', label: 'Student Tracker', icon: 'person_search' },
    { id: 'overview', label: 'Analytics', icon: 'analytics' },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div
          id="mobile-backdrop"
          onClick={onCloseMobile}
          className="fixed inset-0 bg-black/40 z-40 md:hidden backdrop-blur-xs"
        />
      )}

      <nav
        id="main-sidebar"
        className={`fixed left-0 top-0 h-screen w-64 bg-[#f5f5f5] border-r border-[#e5e5e5] flex flex-col py-6 px-2 z-50 transition-transform duration-200 ease-in-out ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Header with Logo */}
        <div className="flex items-center px-4 mb-6">
          <div className="w-10 h-10 rounded-full bg-[#e5e5e5] overflow-hidden mr-3 border border-[#e5e5e5] shrink-0">
            <img
              src={INSTITUTION_LOGO}
              alt="Institution Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <h2 className="text-[20px] font-bold tracking-tight text-[#0a0a0a] truncate font-['Plus_Jakarta_Sans',sans-serif]">
              Project ERP
            </h2>
            <p className="text-[11px] text-[#565555]">Academic Portal</p>
          </div>
        </div>

        {/* New Project CTA Button */}
        <div className="px-3 mb-6">
          <button
            id="btn-new-project"
            onClick={() => {
              onOpenNewProject();
              if (onCloseMobile) onCloseMobile();
            }}
            className="w-full py-2.5 px-4 bg-[#0a0a0a] text-white font-medium text-[14px] rounded-lg hover:bg-[#171717] active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            New Project
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto px-2 space-y-1">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => {
                  setCurrentView(item.id);
                  if (onCloseMobile) onCloseMobile();
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[14px] transition-all duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-white text-[#0a0a0a] border border-[#e5e5e5] font-semibold shadow-xs'
                    : 'text-[#565555] hover:text-[#0a0a0a] hover:bg-[#e5e5e5]'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-[20px] ${
                    isActive ? 'fill text-[#0a0a0a]' : 'text-[#737686]'
                  }`}
                >
                  {item.icon}
                </span>
                <span className="truncate">{item.label}</span>
                {item.id === 'queue' && (
                  <span className="ml-auto text-[11px] bg-[#ffdad6] text-[#93000a] px-1.5 py-0.5 rounded-full font-medium">
                    4
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Request Mentor action (especially visible for students) */}
        <div className="px-3 mb-2">
          <button
            id="btn-request-mentor"
            onClick={() => {
              onOpenMentorRequest();
              if (onCloseMobile) onCloseMobile();
            }}
            className="w-full flex items-center gap-2 px-3 py-2 text-[#3755c3] text-[13px] font-medium hover:bg-[#dde1ff]/40 rounded-lg transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">person_add</span>
            <span>Request Mentor</span>
          </button>
        </div>

        {/* Footer Links */}
        <div className="mt-auto px-2 pt-4 border-t border-[#e5e5e5] space-y-1">
          {/* Dark / Light Mode Switch Button */}
          <button
            id="sidebar-theme-toggle"
            onClick={onToggleTheme}
            className="w-full flex items-center justify-between px-3 py-2 text-[#565555] hover:text-[#0a0a0a] hover:bg-[#e5e5e5] transition-all rounded-lg text-[14px] cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[20px] text-[#f59e0b]">
                {theme === 'dark' ? 'light_mode' : 'dark_mode'}
              </span>
              <span className="font-normal">{theme === 'dark' ? 'Light Theme' : 'Dark Theme'}</span>
            </div>
            <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-[#e5e5e5] text-[#0a0a0a]">
              {theme === 'dark' ? 'Dark' : 'Light'}
            </span>
          </button>

          <button
            id="btn-help-center"
            onClick={() => {
              onOpenHelp();
              if (onCloseMobile) onCloseMobile();
            }}
            className="w-full flex items-center gap-3 px-3 py-2 text-[#565555] hover:text-[#0a0a0a] hover:bg-[#e5e5e5] transition-all rounded-lg text-[14px] cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">help</span>
            <span className="font-normal">Help Center</span>
          </button>

          <button
            id="btn-logout"
            onClick={() => {
              alert("Session state safely maintained in APRS Academic Portal.");
            }}
            className="w-full flex items-center gap-3 px-3 py-2 text-[#565555] hover:text-[#ba1a1a] hover:bg-[#ffdad6]/30 transition-all rounded-lg text-[14px] cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">logout</span>
            <span className="font-normal">Logout</span>
          </button>
        </div>
      </nav>
    </>
  );
};
