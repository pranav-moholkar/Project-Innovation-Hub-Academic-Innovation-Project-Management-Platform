import React, { useState } from 'react';
import { UserRole, SystemAlert, ThemeMode } from '../types';
import { USER_AVATARS } from '../data/initialData';

interface HeaderProps {
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onOpenRoleSwitcher: () => void;
  onOpenSettings: () => void;
  alerts: SystemAlert[];
  onOpenMobileMenu?: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  userRole,
  setUserRole,
  searchQuery,
  setSearchQuery,
  onOpenRoleSwitcher,
  onOpenSettings,
  alerts,
  onOpenMobileMenu,
  theme,
  onToggleTheme,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const unreadAlertsCount = alerts.filter((a) => !a.read).length;

  const roleLabels: Record<UserRole, { title: string; subtitle: string }> = {
    admin: { title: "Administrator", subtitle: "Institutional Operations" },
    faculty: { title: "Faculty Evaluator", subtitle: "Department Reviewer" },
    student: { title: "Student Researcher", subtitle: "Lead Investigator" }
  };

  return (
    <header
      id="main-topbar"
      className="flex justify-between items-center h-16 px-4 md:px-8 w-full sticky top-0 z-40 bg-white border-b border-[#e5e5e5]"
    >
      {/* Left: Mobile menu toggle & Brand & Search */}
      <div className="flex items-center gap-4 md:gap-6 flex-1 max-w-2xl">
        <button
          id="btn-mobile-menu"
          onClick={onOpenMobileMenu}
          className="md:hidden p-2 text-[#171717] hover:bg-[#f5f5f5] rounded-lg transition-colors cursor-pointer"
          aria-label="Open Navigation"
        >
          <span className="material-symbols-outlined text-[24px]">menu</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="text-[20px] font-bold tracking-tight text-[#0a0a0a] font-['Plus_Jakarta_Sans',sans-serif]">
            APRS
          </span>
          <span className="hidden sm:inline-block text-[11px] px-2 py-0.5 rounded-full bg-[#f3f3f4] text-[#565555] font-mono border border-[#e5e5e5]">
            v2.6
          </span>
        </div>

        {/* Global Search Bar */}
        <div className="relative flex-1 max-w-md hidden sm:block">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#565555] text-[18px]">
            search
          </span>
          <input
            id="global-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects, students, codes..."
            className="w-full pl-9 pr-8 py-1.5 bg-[#f5f5f5] border border-[#e5e5e5] rounded-full text-[14px] text-[#1a1c1c] placeholder:text-[#737686] focus:border-[#171717] focus:bg-white focus:outline-none transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#737686] hover:text-[#0a0a0a]"
            >
              <span className="material-symbols-outlined text-[16px]">close</span>
            </button>
          )}
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2 md:gap-4 relative">
        {/* Role Switcher Pill */}
        <button
          id="btn-role-switcher"
          onClick={onOpenRoleSwitcher}
          className="text-[#565555] hover:text-[#0a0a0a] hover:bg-[#f5f5f5] text-[14px] font-medium py-1.5 px-3 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">swap_horiz</span>
          <span className="hidden md:inline">Role:</span>
          <span className="text-[#0a0a0a] font-semibold underline decoration-[#737686]/50 underline-offset-4">
            {roleLabels[userRole].title}
          </span>
        </button>

        <div className="w-px h-4 bg-[#e5e5e5] mx-1"></div>

        {/* Notifications Icon & Popover */}
        <div className="relative">
          <button
            id="btn-notifications-toggle"
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfileMenu(false);
            }}
            className="text-[#565555] hover:text-[#0a0a0a] hover:bg-[#f5f5f5] p-2 rounded-full transition-colors flex items-center justify-center relative cursor-pointer"
            aria-label="Notifications"
          >
            <span className="material-symbols-outlined text-[20px]">notifications</span>
            {unreadAlertsCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#ea580c] rounded-full ring-2 ring-white"></span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div
              id="notifications-popover"
              className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border border-[#e5e5e5] rounded-xl shadow-lg z-50 p-4 animate-in fade-in slide-in-from-top-2 duration-150"
            >
              <div className="flex justify-between items-center pb-3 border-b border-[#e5e5e5]">
                <div className="flex items-center gap-2">
                  <h4 className="text-[14px] font-semibold text-[#0a0a0a]">System Notifications</h4>
                  {unreadAlertsCount > 0 && (
                    <span className="text-[11px] bg-[#ffdad6] text-[#93000a] font-medium px-2 py-0.5 rounded-full">
                      {unreadAlertsCount} new
                    </span>
                  )}
                </div>
                <button
                  onClick={() => setShowNotifications(false)}
                  className="text-[#737686] hover:text-[#0a0a0a]"
                >
                  <span className="material-symbols-outlined text-[16px]">close</span>
                </button>
              </div>

              <div className="divide-y divide-[#e5e5e5] max-h-72 overflow-y-auto">
                {alerts.map((alert) => (
                  <div key={alert.id} className="py-3 flex gap-3 items-start">
                    <span
                      className={`material-symbols-outlined text-[18px] shrink-0 mt-0.5 ${
                        alert.type === 'error'
                          ? 'text-[#ba1a1a]'
                          : alert.type === 'warning'
                          ? 'text-[#ea580c]'
                          : 'text-[#737686]'
                      }`}
                    >
                      {alert.type === 'error' ? 'error' : alert.type === 'warning' ? 'warning' : 'info'}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] text-[#171717] leading-snug">{alert.message}</p>
                      <span className="text-[11px] text-[#565555]">{alert.timeAgo}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Theme Mode Toggle Button */}
        <button
          id="btn-theme-toggle"
          onClick={onToggleTheme}
          className="text-[#565555] hover:text-[#0a0a0a] hover:bg-[#f5f5f5] p-2 rounded-full transition-colors flex items-center justify-center cursor-pointer relative group"
          aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {theme === 'dark' ? (
            <span className="material-symbols-outlined text-[20px] text-[#f59e0b]">light_mode</span>
          ) : (
            <span className="material-symbols-outlined text-[20px]">dark_mode</span>
          )}
        </button>

        {/* Settings button */}
        <button
          id="btn-settings"
          onClick={onOpenSettings}
          className="text-[#565555] hover:text-[#0a0a0a] hover:bg-[#f5f5f5] p-2 rounded-full transition-colors flex items-center justify-center cursor-pointer"
          aria-label="Settings"
        >
          <span className="material-symbols-outlined text-[20px]">settings</span>
        </button>

        {/* User Profile Avatar with dropdown */}
        <div className="relative">
          <div
            id="user-profile-avatar"
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotifications(false);
            }}
            className="w-8 h-8 rounded-full bg-[#f5f5f5] border border-[#e5e5e5] overflow-hidden ml-1 cursor-pointer hover:ring-2 hover:ring-[#004ac6]/30 transition-all"
          >
            <img
              src={USER_AVATARS[userRole]}
              alt="User profile"
              className="w-full h-full object-cover"
            />
          </div>

          {showProfileMenu && (
            <div
              id="profile-popover"
              className="absolute right-0 mt-2 w-64 bg-white border border-[#e5e5e5] rounded-xl shadow-lg z-50 p-4 animate-in fade-in slide-in-from-top-2 duration-150"
            >
              <div className="flex items-center gap-3 pb-3 border-b border-[#e5e5e5]">
                <img
                  src={USER_AVATARS[userRole]}
                  alt="Profile"
                  className="w-10 h-10 rounded-full object-cover border border-[#e5e5e5]"
                />
                <div className="min-w-0">
                  <p className="text-[14px] font-semibold text-[#0a0a0a] truncate">
                    {userRole === 'admin' ? 'Dr. Sarah Jenkins' : userRole === 'faculty' ? 'Dr. Robert Sterling' : 'Jane Doe'}
                  </p>
                  <p className="text-[11px] text-[#565555]">{roleLabels[userRole].subtitle}</p>
                </div>
              </div>

              <div className="py-2 space-y-1">
                <button
                  onClick={() => {
                    setUserRole('admin');
                    setShowProfileMenu(false);
                  }}
                  className={`w-full text-left px-3 py-1.5 text-[13px] rounded-md transition-colors flex items-center justify-between ${
                    userRole === 'admin' ? 'bg-[#f5f5f5] font-semibold text-[#0a0a0a]' : 'text-[#565555] hover:bg-[#f5f5f5]'
                  }`}
                >
                  <span>Switch to Administrator</span>
                  {userRole === 'admin' && <span className="text-[11px] font-mono text-[#004ac6]">Active</span>}
                </button>
                <button
                  onClick={() => {
                    setUserRole('faculty');
                    setShowProfileMenu(false);
                  }}
                  className={`w-full text-left px-3 py-1.5 text-[13px] rounded-md transition-colors flex items-center justify-between ${
                    userRole === 'faculty' ? 'bg-[#f5f5f5] font-semibold text-[#0a0a0a]' : 'text-[#565555] hover:bg-[#f5f5f5]'
                  }`}
                >
                  <span>Switch to Faculty Evaluator</span>
                  {userRole === 'faculty' && <span className="text-[11px] font-mono text-[#004ac6]">Active</span>}
                </button>
                <button
                  onClick={() => {
                    setUserRole('student');
                    setShowProfileMenu(false);
                  }}
                  className={`w-full text-left px-3 py-1.5 text-[13px] rounded-md transition-colors flex items-center justify-between ${
                    userRole === 'student' ? 'bg-[#f5f5f5] font-semibold text-[#0a0a0a]' : 'text-[#565555] hover:bg-[#f5f5f5]'
                  }`}
                >
                  <span>Switch to Student Researcher</span>
                  {userRole === 'student' && <span className="text-[11px] font-mono text-[#004ac6]">Active</span>}
                </button>
              </div>

              <div className="pt-2 border-t border-[#e5e5e5] space-y-1">
                <button
                  onClick={() => {
                    onToggleTheme();
                  }}
                  className="w-full text-left px-3 py-1.5 text-[13px] text-[#565555] hover:bg-[#f5f5f5] rounded-md transition-colors flex items-center justify-between cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[16px]">
                      {theme === 'dark' ? 'light_mode' : 'dark_mode'}
                    </span>
                    <span>{theme === 'dark' ? 'Light Theme' : 'Dark Theme'}</span>
                  </div>
                  <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-[#e5e5e5] text-[#0a0a0a]">
                    {theme === 'dark' ? 'Dark' : 'Light'}
                  </span>
                </button>

                <button
                  onClick={() => {
                    onOpenSettings();
                    setShowProfileMenu(false);
                  }}
                  className="w-full text-left px-3 py-1.5 text-[13px] text-[#565555] hover:bg-[#f5f5f5] rounded-md transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[16px]">tune</span>
                  <span>Portal Preferences</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
