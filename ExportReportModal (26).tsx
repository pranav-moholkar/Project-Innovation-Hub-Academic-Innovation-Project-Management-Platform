import React, { useState } from 'react';
import { ProjectItem, DepartmentMetric } from '../types';

interface ExportReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  projects: ProjectItem[];
  departmentMetrics: DepartmentMetric[];
}

export const ExportReportModal: React.FC<ExportReportModalProps> = ({
  isOpen,
  onClose,
  projects,
  departmentMetrics,
}) => {
  const [downloadFormat, setDownloadFormat] = useState<'csv' | 'json' | 'print'>('csv');
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  if (!isOpen) return null;

  const handleDownload = () => {
    if (downloadFormat === 'csv') {
      const headers = ['Project Code', 'Title', 'Student Leader', 'Department', 'Phase', 'Status', 'Commits', 'Papers Cited'];
      const rows = projects.map((p) => [
        p.code,
        `"${p.title.replace(/"/g, '""')}"`,
        `"${p.studentLeader.name}"`,
        `"${p.department}"`,
        p.phase,
        p.status,
        p.commitsCount,
        p.papersCitedCount
      ]);
      const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', `APRS_Institutional_Report_${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else if (downloadFormat === 'json') {
      const blob = new Blob([JSON.stringify({ departmentMetrics, projects }, null, 2)], {
        type: 'application/json',
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', `APRS_Data_Export_${new Date().toISOString().split('T')[0]}.json`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      window.print();
    }

    setDownloadSuccess(true);
    setTimeout(() => {
      setDownloadSuccess(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <div
        id="modal-export-report"
        className="bg-white border border-[#e5e5e5] rounded-xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-150"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#e5e5e5] bg-[#f5f5f5] flex justify-between items-center">
          <div>
            <h3 className="text-[18px] font-bold text-[#0a0a0a]">Export Institutional Analytics Report</h3>
            <p className="text-[12px] text-[#565555]">Download compiled audit and evaluation records</p>
          </div>
          <button
            onClick={onClose}
            className="text-[#737686] hover:text-[#0a0a0a] p-1 rounded-md transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          <div className="bg-[#f9f9f9] border border-[#e5e5e5] rounded-lg p-4 space-y-2">
            <div className="flex justify-between text-[13px]">
              <span className="text-[#565555]">Active Tracked Repositories:</span>
              <span className="font-mono font-semibold text-[#0a0a0a]">{840 + projects.length}</span>
            </div>
            <div className="flex justify-between text-[13px]">
              <span className="text-[#565555]">Total Enrolled Students:</span>
              <span className="font-mono font-semibold text-[#0a0a0a]">2,450</span>
            </div>
            <div className="flex justify-between text-[13px]">
              <span className="text-[#565555]">Department Aggregations:</span>
              <span className="font-mono font-semibold text-[#0a0a0a]">4 Disciplines (CSE, IT, ECE, ME)</span>
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[#171717] mb-2">
              Select Export Format
            </label>
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setDownloadFormat('csv')}
                className={`p-3 rounded-lg border text-center transition-all cursor-pointer ${
                  downloadFormat === 'csv'
                    ? 'border-[#0a0a0a] bg-[#f5f5f5] font-semibold text-[#0a0a0a]'
                    : 'border-[#e5e5e5] text-[#565555] hover:bg-[#f9f9f9]'
                }`}
              >
                <span className="material-symbols-outlined text-[24px] block mb-1">table_chart</span>
                <span className="text-[13px]">CSV Sheet</span>
              </button>

              <button
                type="button"
                onClick={() => setDownloadFormat('json')}
                className={`p-3 rounded-lg border text-center transition-all cursor-pointer ${
                  downloadFormat === 'json'
                    ? 'border-[#0a0a0a] bg-[#f5f5f5] font-semibold text-[#0a0a0a]'
                    : 'border-[#e5e5e5] text-[#565555] hover:bg-[#f9f9f9]'
                }`}
              >
                <span className="material-symbols-outlined text-[24px] block mb-1">code</span>
                <span className="text-[13px]">JSON Data</span>
              </button>

              <button
                type="button"
                onClick={() => setDownloadFormat('print')}
                className={`p-3 rounded-lg border text-center transition-all cursor-pointer ${
                  downloadFormat === 'print'
                    ? 'border-[#0a0a0a] bg-[#f5f5f5] font-semibold text-[#0a0a0a]'
                    : 'border-[#e5e5e5] text-[#565555] hover:bg-[#f9f9f9]'
                }`}
              >
                <span className="material-symbols-outlined text-[24px] block mb-1">print</span>
                <span className="text-[13px]">Print / PDF</span>
              </button>
            </div>
          </div>

          {downloadSuccess && (
            <div className="p-3 bg-[#dcfce7] border border-[#bbf7d0] text-[#16a34a] rounded-lg text-[13px] font-medium flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">check_circle</span>
              Report generated successfully! Downloading file...
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-[#e5e5e5] bg-[#f5f5f5] flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-[#e5e5e5] text-[#171717] rounded-lg text-[13px] font-medium hover:bg-white transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleDownload}
            className="px-5 py-2 bg-[#0a0a0a] text-white rounded-lg text-[13px] font-medium hover:bg-[#171717] transition-colors flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]">file_download</span>
            Download Report
          </button>
        </div>
      </div>
    </div>
  );
};
