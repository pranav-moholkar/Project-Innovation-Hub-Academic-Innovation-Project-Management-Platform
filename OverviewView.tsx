import React, { useState } from 'react';
import { DepartmentMetric, SystemAlert, ProjectItem } from '../types';

interface OverviewViewProps {
  departmentMetrics: DepartmentMetric[];
  alerts: SystemAlert[];
  projects: ProjectItem[];
  onExportReport: () => void;
  onSelectDepartmentFilter: (deptName: string) => void;
  onViewAllLogs: () => void;
}

export const OverviewView: React.FC<OverviewViewProps> = ({
  departmentMetrics,
  alerts,
  projects,
  onExportReport,
  onSelectDepartmentFilter,
  onViewAllLogs,
}) => {
  const [activeDeptFilter, setActiveDeptFilter] = useState<string | null>(null);

  const totalApproved = projects.filter((p) => p.status === 'Approved').length;
  const totalPending = projects.filter((p) => p.status === 'Pending Review').length;

  return (
    <div id="screen-institutional-overview" className="p-4 md:p-8 flex-1 pb-16 max-w-[1200px] mx-auto w-full">
      {/* Page Header */}
      <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-[32px] md:text-[36px] font-bold tracking-tight text-[#0a0a0a] font-['Plus_Jakarta_Sans',sans-serif]">
            Institutional Overview
          </h2>
          <p className="text-[16px] text-[#565555] mt-1 max-w-2xl font-['Inter',sans-serif]">
            High-level administrative metrics and project distribution across departments.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            id="btn-export-report"
            onClick={onExportReport}
            className="px-4 py-2 border border-[#e5e5e5] text-[#171717] bg-white rounded-lg font-medium text-[14px] hover:bg-[#f5f5f5] hover:border-[#737686] transition-all shadow-xs flex items-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">download</span>
            Export Report
          </button>
        </div>
      </div>

      {/* Metrics Grid (4 Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {/* Metric Card 1: Total Students */}
        <div
          id="metric-card-total-students"
          className="bg-white border border-[#e5e5e5] rounded-xl p-6 hover:shadow-sm transition-all"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-[14px] font-medium text-[#565555] uppercase tracking-wider font-['Inter',sans-serif]">
              Total Students
            </span>
            <span className="material-symbols-outlined text-[#737686] text-[22px]">groups</span>
          </div>
          <div className="text-[30px] font-semibold text-[#0a0a0a] font-['Geist_Mono',monospace]">
            2,450
          </div>
          <div className="mt-2 text-[12px] flex items-center text-[#16a34a] font-medium">
            <span className="material-symbols-outlined text-[16px] mr-1">trending_up</span>
            <span>+12% from last semester</span>
          </div>
        </div>

        {/* Metric Card 2: Active Projects */}
        <div
          id="metric-card-active-projects"
          className="bg-white border border-[#e5e5e5] rounded-xl p-6 hover:shadow-sm transition-all"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-[14px] font-medium text-[#565555] uppercase tracking-wider font-['Inter',sans-serif]">
              Active Projects
            </span>
            <span className="material-symbols-outlined text-[#737686] text-[22px]">account_tree</span>
          </div>
          <div className="text-[30px] font-semibold text-[#0a0a0a] font-['Geist_Mono',monospace]">
            {840 + projects.length}
          </div>
          <div className="mt-2 text-[12px] flex items-center text-[#565555]">
            <span className="material-symbols-outlined text-[16px] mr-1">horizontal_rule</span>
            <span>Stable volume</span>
          </div>
        </div>

        {/* Metric Card 3: Approved */}
        <div
          id="metric-card-approved"
          className="bg-white border border-[#e5e5e5] rounded-xl p-6 hover:shadow-sm transition-all"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-[14px] font-medium text-[#565555] uppercase tracking-wider font-['Inter',sans-serif]">
              Approved
            </span>
            <span className="material-symbols-outlined text-[#737686] text-[22px]">check_circle</span>
          </div>
          <div className="text-[30px] font-semibold text-[#0a0a0a] font-['Geist_Mono',monospace]">
            {610 + totalApproved}
          </div>
          <div className="mt-2 text-[12px] flex items-center text-[#16a34a] font-medium">
            <span className="material-symbols-outlined text-[16px] mr-1">trending_up</span>
            <span>73% approval rate</span>
          </div>
        </div>

        {/* Metric Card 4: Overdue Tasks */}
        <div
          id="metric-card-overdue-tasks"
          className="bg-white border border-[#e5e5e5] rounded-xl p-6 hover:shadow-sm transition-all"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-[14px] font-medium text-[#565555] uppercase tracking-wider font-['Inter',sans-serif]">
              Overdue Tasks
            </span>
            <span className="material-symbols-outlined text-[#ba1a1a] text-[22px]">warning</span>
          </div>
          <div className="text-[30px] font-semibold text-[#0a0a0a] font-['Geist_Mono',monospace]">
            47
          </div>
          <div className="mt-2 text-[12px] flex items-center text-[#ba1a1a] font-medium">
            <span className="material-symbols-outlined text-[16px] mr-1">trending_up</span>
            <span>Requires attention</span>
          </div>
        </div>
      </div>

      {/* Bento Grid Section (2 columns: Department Analytics + System Alerts) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Department Analytics (Spans 2 cols) */}
        <div
          id="department-analytics-card"
          className="lg:col-span-2 bg-white border border-[#e5e5e5] rounded-xl p-6 flex flex-col hover:shadow-sm transition-all"
        >
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-[20px] font-semibold text-[#0a0a0a] font-['Inter',sans-serif]">
                Department Analytics
              </h3>
              <p className="text-[12px] text-[#565555]">Active projects distribution by engineering discipline</p>
            </div>
            <div className="flex items-center gap-2">
              {activeDeptFilter && (
                <button
                  onClick={() => setActiveDeptFilter(null)}
                  className="text-[12px] text-[#004ac6] hover:underline"
                >
                  Clear filter
                </button>
              )}
              <button
                id="btn-dept-menu"
                onClick={() => onSelectDepartmentFilter('All')}
                className="text-[#565555] hover:text-[#0a0a0a] p-1 rounded-md transition-colors"
                title="View department breakdown"
              >
                <span className="material-symbols-outlined">more_horiz</span>
              </button>
            </div>
          </div>

          <div className="flex-1 space-y-6">
            {departmentMetrics.map((dept) => {
              const isSelected = activeDeptFilter === dept.name;
              return (
                <div
                  key={dept.code}
                  onClick={() => {
                    const next = isSelected ? null : dept.name;
                    setActiveDeptFilter(next);
                    if (next) onSelectDepartmentFilter(dept.name);
                  }}
                  className={`p-2 -mx-2 rounded-lg cursor-pointer transition-colors ${
                    isSelected ? 'bg-[#f5f5f5] ring-1 ring-[#e5e5e5]' : 'hover:bg-[#f9f9f9]'
                  }`}
                >
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-[14px] font-medium text-[#171717]">{dept.name}</span>
                    <span className="text-[14px] font-mono text-[#565555]">{dept.projectsCount} Projects</span>
                  </div>
                  <div className="w-full h-2.5 bg-[#f5f5f5] rounded-full overflow-hidden border border-[#e5e5e5]/50">
                    <div
                      className={`h-full ${dept.colorClass} rounded-full transition-all duration-500`}
                      style={{ width: `${dept.percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Department Summary Footer */}
          <div className="mt-6 pt-4 border-t border-[#e5e5e5] flex items-center justify-between text-[12px] text-[#565555]">
            <span>Total Tracked Repositories: 760</span>
            <span className="font-mono text-[#16a34a] font-medium">98.2% Active Reporting Compliance</span>
          </div>
        </div>

        {/* System Alerts Card */}
        <div
          id="system-alerts-card"
          className="bg-white border border-[#e5e5e5] rounded-xl p-6 flex flex-col hover:shadow-sm transition-all"
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-[20px] font-semibold text-[#0a0a0a] font-['Inter',sans-serif]">
              System Alerts
            </h3>
            <span className="px-2.5 py-1 bg-[#ffdad6] text-[#93000a] rounded-full text-[11px] font-semibold">
              {alerts.filter((a) => !a.read).length} New
            </span>
          </div>

          <ul className="space-y-0 flex-1 divide-y divide-[#e5e5e5]">
            {alerts.slice(0, 3).map((alert) => (
              <li key={alert.id} className="py-3.5 flex gap-3 items-start first:pt-0 last:pb-0">
                <span
                  className={`material-symbols-outlined text-[20px] mt-0.5 shrink-0 ${
                    alert.type === 'error'
                      ? 'text-[#ba1a1a]'
                      : alert.type === 'warning'
                      ? 'text-[#ea580c]'
                      : 'text-[#737686]'
                  }`}
                >
                  {alert.type === 'error' ? 'error' : alert.type === 'warning' ? 'warning' : 'info'}
                </span>
                <div>
                  <p className="text-[14px] text-[#171717] leading-tight font-normal">{alert.message}</p>
                  <span className="text-[11px] text-[#565555] mt-1 inline-block">{alert.timeAgo}</span>
                </div>
              </li>
            ))}
          </ul>

          <button
            id="btn-view-all-logs"
            onClick={onViewAllLogs}
            className="mt-6 w-full py-2.5 border border-[#e5e5e5] text-[#171717] bg-white rounded-lg font-medium text-[14px] hover:bg-[#f5f5f5] hover:border-[#737686] transition-all cursor-pointer"
          >
            View All Logs
          </button>
        </div>
      </div>
    </div>
  );
};
