import React from 'react';
import { SystemAlert } from '../types';

interface AuditLogsModalProps {
  isOpen: boolean;
  onClose: () => void;
  alerts: SystemAlert[];
  onClearAlerts?: () => void;
}

export const AuditLogsModal: React.FC<AuditLogsModalProps> = ({
  isOpen,
  onClose,
  alerts,
  onClearAlerts,
}) => {
  if (!isOpen) return null;

  const logs = [
    ...alerts,
    {
      id: 'log-5',
      type: 'info' as const,
      message: 'Automated database snapshot created: db_snap_2026_08_25.enc',
      timeAgo: '6 hrs ago',
      read: true,
      timestamp: Date.now() - 6 * 3600 * 1000
    },
    {
      id: 'log-6',
      type: 'info' as const,
      message: 'Faculty member Dr. Robert Sterling evaluated project CSE_2026_001 (Composite: 7.5/10)',
      timeAgo: '12 hrs ago',
      read: true,
      timestamp: Date.now() - 12 * 3600 * 1000
    },
    {
      id: 'log-7',
      type: 'warning' as const,
      message: 'Submissions cutoff threshold reminder dispatched to 42 student leaders.',
      timeAgo: '1 day ago',
      read: true,
      timestamp: Date.now() - 24 * 3600 * 1000
    },
    {
      id: 'log-8',
      type: 'info' as const,
      message: 'System initialization completed under Academic Portal Release v2.6.',
      timeAgo: '2 days ago',
      read: true,
      timestamp: Date.now() - 48 * 3600 * 1000
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <div
        id="modal-audit-logs"
        className="bg-white border border-[#e5e5e5] rounded-xl shadow-2xl w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#e5e5e5] bg-[#f5f5f5] flex justify-between items-center">
          <div>
            <h3 className="text-[18px] font-bold text-[#0a0a0a]">System Event & Audit Logs</h3>
            <p className="text-[12px] text-[#565555]">Real-time operational monitoring and security telemetry</p>
          </div>
          <button
            onClick={onClose}
            className="text-[#737686] hover:text-[#0a0a0a] p-1 rounded-md transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* List */}
        <div className="p-6 overflow-y-auto divide-y divide-[#e5e5e5] flex-1">
          {logs.map((log) => (
            <div key={log.id} className="py-3.5 flex items-start gap-3 first:pt-0 last:pb-0">
              <span
                className={`material-symbols-outlined text-[20px] shrink-0 mt-0.5 ${
                  log.type === 'error'
                    ? 'text-[#ba1a1a]'
                    : log.type === 'warning'
                    ? 'text-[#ea580c]'
                    : 'text-[#737686]'
                }`}
              >
                {log.type === 'error' ? 'error' : log.type === 'warning' ? 'warning' : 'info'}
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start gap-2">
                  <p className="text-[14px] text-[#171717] leading-snug">{log.message}</p>
                  <span className="text-[11px] font-mono text-[#565555] shrink-0">{log.timeAgo}</span>
                </div>
                <div className="text-[11px] text-[#737686] font-mono mt-1">
                  ID: {log.id} • Status: Logged to Audit Store
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-[#e5e5e5] bg-[#f5f5f5] flex justify-between items-center">
          <span className="text-[12px] text-[#565555]">All audit events retained for 180 days</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-[#0a0a0a] text-white rounded-lg text-[13px] font-medium hover:bg-[#171717] transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
