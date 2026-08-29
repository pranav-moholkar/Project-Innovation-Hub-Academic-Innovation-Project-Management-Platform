import React from 'react';
import { ProjectItem } from '../types';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  isOpen: boolean;
  onClose: () => void;
  onApprove?: (projectId: string) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  isOpen,
  onClose,
  onApprove,
}) => {
  if (!isOpen || !project) return null;

  const evalAvg = project.evaluation
    ? (
        (project.evaluation.technicalDepth +
          project.evaluation.innovation +
          project.evaluation.methodology +
          project.evaluation.feasibility) /
        4
      ).toFixed(1)
    : 'N/A';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <div
        id="modal-project-detail"
        className="bg-white border border-[#e5e5e5] rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150"
      >
        {/* Header */}
        <div className="p-6 border-b border-[#e5e5e5] bg-[#f5f5f5] flex justify-between items-start">
          <div className="min-w-0 pr-4">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-[12px] bg-white px-2 py-0.5 rounded border border-[#e5e5e5] text-[#565555] font-semibold">
                {project.code}
              </span>
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] font-medium border ${
                  project.status === 'Approved'
                    ? 'bg-[#dcfce7] text-[#16a34a] border-[#bbf7d0]'
                    : 'bg-[#e8e8e8] text-[#565555] border-[#e5e5e5]'
                }`}
              >
                {project.status}
              </span>
            </div>
            <h3 className="text-[20px] font-bold text-[#0a0a0a] leading-snug">
              {project.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-[#737686] hover:text-[#0a0a0a] p-1 rounded-md transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-[14px]">
          {/* Abstract */}
          <div>
            <h4 className="text-[12px] font-semibold text-[#565555] uppercase tracking-wider mb-2">
              Research Abstract
            </h4>
            <p className="text-[#171717] leading-relaxed bg-[#f9f9f9] p-3.5 rounded-lg border border-[#e5e5e5]">
              {project.abstract}
            </p>
          </div>

          {/* Student & Faculty Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 border border-[#e5e5e5] rounded-xl bg-white">
              <div className="text-[11px] font-semibold text-[#737686] uppercase mb-1">Student Leader</div>
              <div className="font-semibold text-[#0a0a0a] text-[15px]">{project.studentLeader.name}</div>
              <div className="text-[12px] text-[#565555]">{project.studentLeader.email}</div>
              <div className="text-[12px] text-[#565555] mt-1">{project.department}</div>
            </div>

            <div className="p-4 border border-[#e5e5e5] rounded-xl bg-white">
              <div className="text-[11px] font-semibold text-[#737686] uppercase mb-1">Faculty Mentor</div>
              <div className="font-semibold text-[#0a0a0a] text-[15px]">{project.mentor || 'Dr. Robert Sterling'}</div>
              <div className="text-[12px] text-[#565555]">Department Faculty Advisor</div>
              <div className="text-[12px] text-[#16a34a] mt-1 font-medium">Weekly Consults Active</div>
            </div>
          </div>

          {/* Rubric Evaluation Breakdown */}
          {project.evaluation && (
            <div className="p-4 border border-[#e5e5e5] rounded-xl bg-[#f5f5f5]">
              <div className="flex justify-between items-center mb-3">
                <h4 className="text-[13px] font-bold text-[#0a0a0a]">Faculty Rubric Evaluation</h4>
                <span className="text-[16px] font-bold text-[#0a0a0a] font-mono">
                  {evalAvg} / 10
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-3 text-center">
                <div className="bg-white p-2 rounded-lg border border-[#e5e5e5]">
                  <div className="text-[10px] text-[#565555] uppercase">Technical Depth</div>
                  <div className="text-[16px] font-bold font-mono text-[#0a0a0a]">{project.evaluation.technicalDepth}/10</div>
                </div>
                <div className="bg-white p-2 rounded-lg border border-[#e5e5e5]">
                  <div className="text-[10px] text-[#565555] uppercase">Innovation</div>
                  <div className="text-[16px] font-bold font-mono text-[#0a0a0a]">{project.evaluation.innovation}/10</div>
                </div>
                <div className="bg-white p-2 rounded-lg border border-[#e5e5e5]">
                  <div className="text-[10px] text-[#565555] uppercase">Methodology</div>
                  <div className="text-[16px] font-bold font-mono text-[#0a0a0a]">{project.evaluation.methodology}/10</div>
                </div>
                <div className="bg-white p-2 rounded-lg border border-[#e5e5e5]">
                  <div className="text-[10px] text-[#565555] uppercase">Feasibility</div>
                  <div className="text-[16px] font-bold font-mono text-[#0a0a0a]">{project.evaluation.feasibility}/10</div>
                </div>
              </div>

              {project.evaluation.notes && (
                <div className="bg-white p-3 rounded-lg border border-[#e5e5e5] text-[13px] text-[#171717]">
                  <span className="font-medium text-[#565555]">Reviewer Note: </span>
                  {project.evaluation.notes}
                </div>
              )}
            </div>
          )}

          {/* Repository Stats */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 border border-[#e5e5e5] rounded-lg text-center bg-white">
              <div className="text-[11px] text-[#565555]">Weekly Commits</div>
              <div className="text-[18px] font-bold font-mono text-[#0a0a0a]">{project.commitsCount}</div>
            </div>
            <div className="p-3 border border-[#e5e5e5] rounded-lg text-center bg-white">
              <div className="text-[11px] text-[#565555]">Papers Cited</div>
              <div className="text-[18px] font-bold font-mono text-[#0a0a0a]">{project.papersCitedCount}</div>
            </div>
            <div className="p-3 border border-[#e5e5e5] rounded-lg text-center bg-white">
              <div className="text-[11px] text-[#565555]">Phase Progression</div>
              <div className="text-[18px] font-bold font-mono text-[#004ac6]">{project.phaseNumber}/6</div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#e5e5e5] bg-[#f5f5f5] flex justify-between items-center">
          <span className="text-[12px] text-[#737686]">Last updated on {project.updatedAt}</span>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-[#e5e5e5] text-[#171717] rounded-lg text-[13px] font-medium hover:bg-white transition-colors"
            >
              Close
            </button>
            {onApprove && project.status !== 'Approved' && (
              <button
                onClick={() => {
                  onApprove(project.id);
                  onClose();
                }}
                className="px-4 py-2 bg-[#0a0a0a] text-white rounded-lg text-[13px] font-medium hover:bg-[#171717] transition-colors"
              >
                Approve Project
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
