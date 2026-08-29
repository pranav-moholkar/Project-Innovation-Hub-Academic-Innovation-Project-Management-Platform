import React, { useState } from 'react';
import { ProjectItem, ProjectPhase } from '../types';

interface NewProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProject: (project: Omit<ProjectItem, 'id'>) => void;
}

export const NewProjectModal: React.FC<NewProjectModalProps> = ({
  isOpen,
  onClose,
  onAddProject,
}) => {
  const [title, setTitle] = useState('');
  const [department, setDepartment] = useState<'Computer Science (CSE)' | 'Information Tech (IT)' | 'Electronics (ECE)' | 'Mechanical (ME)'>('Computer Science (CSE)');
  const [studentName, setStudentName] = useState('Jane Doe');
  const [studentEmail, setStudentEmail] = useState('jane.doe@univ.edu');
  const [abstract, setAbstract] = useState('');
  const [phase, setPhase] = useState<ProjectPhase>('Proposal');
  const [tagsInput, setTagsInput] = useState('ML, IoT, Robotics');
  const [mentor, setMentor] = useState('Dr. Robert Sterling');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !abstract.trim()) return;

    const deptPrefix = department.includes('CSE')
      ? 'CSE'
      : department.includes('IT')
      ? 'IT'
      : department.includes('ECE')
      ? 'EE'
      : 'ME';
    const code = `${deptPrefix}_2026_${Math.floor(100 + Math.random() * 900)}`;

    const phaseNumberMap: Record<ProjectPhase, number> = {
      'Proposal': 1,
      'Literature Review': 2,
      'Mid-term': 3,
      'Data Collection': 4,
      'Implementation': 5,
      'Final': 6
    };

    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean)
      .map((label) => ({
        label,
        color: label.toLowerCase().includes('ml') || label.toLowerCase().includes('data')
          ? 'bg-purple-600'
          : label.toLowerCase().includes('iot')
          ? 'bg-amber-600'
          : undefined,
      }));

    const initials = studentName
      .split(' ')
      .map((n) => n[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();

    onAddProject({
      code,
      title,
      abstract,
      studentLeader: {
        name: studentName,
        initials: initials || 'JD',
        email: studentEmail,
        department,
        semester: 'Sem 7'
      },
      department,
      phase,
      phaseNumber: phaseNumberMap[phase] || 1,
      status: 'Pending Review',
      stars: 1,
      tags,
      commitsCount: 2,
      papersCitedCount: 4,
      mentor,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      evaluation: {
        technicalDepth: 5,
        innovation: 5,
        methodology: 5,
        feasibility: 5,
        notes: '',
        isSubmitted: false
      }
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <div
        id="modal-new-project"
        className="bg-white border border-[#e5e5e5] rounded-xl shadow-2xl w-full max-w-xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#e5e5e5] bg-[#f5f5f5] flex justify-between items-center">
          <div>
            <h3 className="text-[18px] font-bold text-[#0a0a0a]">Register New Research Project</h3>
            <p className="text-[12px] text-[#565555]">Submit proposal to APRS department review pipeline</p>
          </div>
          <button
            onClick={onClose}
            className="text-[#737686] hover:text-[#0a0a0a] p-1 rounded-md transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 flex-1">
          <div>
            <label className="block text-[13px] font-medium text-[#171717] mb-1">
              Project Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Autonomous Drone Swarm Navigation in Obstructed Airspace"
              className="w-full border border-[#e5e5e5] rounded-lg px-3 py-2 text-[14px] text-[#0a0a0a] focus:border-[#171717] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[13px] font-medium text-[#171717] mb-1">
                Department *
              </label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value as any)}
                className="w-full border border-[#e5e5e5] rounded-lg px-3 py-2 text-[14px] text-[#0a0a0a] focus:border-[#171717] focus:outline-none bg-white"
              >
                <option value="Computer Science (CSE)">Computer Science (CSE)</option>
                <option value="Information Tech (IT)">Information Tech (IT)</option>
                <option value="Electronics (ECE)">Electronics (ECE)</option>
                <option value="Mechanical (ME)">Mechanical (ME)</option>
              </select>
            </div>

            <div>
              <label className="block text-[13px] font-medium text-[#171717] mb-1">
                Initial Phase *
              </label>
              <select
                value={phase}
                onChange={(e) => setPhase(e.target.value as any)}
                className="w-full border border-[#e5e5e5] rounded-lg px-3 py-2 text-[14px] text-[#0a0a0a] focus:border-[#171717] focus:outline-none bg-white"
              >
                <option value="Proposal">Phase 1: Proposal</option>
                <option value="Literature Review">Phase 2: Literature Review</option>
                <option value="Mid-term">Phase 3: Mid-term</option>
                <option value="Data Collection">Phase 4: Data Collection</option>
                <option value="Implementation">Phase 5: Implementation</option>
                <option value="Final">Phase 6: Final</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[13px] font-medium text-[#171717] mb-1">
                Student Leader Name *
              </label>
              <input
                type="text"
                required
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                className="w-full border border-[#e5e5e5] rounded-lg px-3 py-2 text-[14px] text-[#0a0a0a] focus:border-[#171717] focus:outline-none"
              >
              </input>
            </div>

            <div>
              <label className="block text-[13px] font-medium text-[#171717] mb-1">
                Faculty Mentor
              </label>
              <input
                type="text"
                value={mentor}
                onChange={(e) => setMentor(e.target.value)}
                placeholder="e.g. Dr. Robert Sterling"
                className="w-full border border-[#e5e5e5] rounded-lg px-3 py-2 text-[14px] text-[#0a0a0a] focus:border-[#171717] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[#171717] mb-1">
              Abstract & Objectives *
            </label>
            <textarea
              required
              rows={3}
              value={abstract}
              onChange={(e) => setAbstract(e.target.value)}
              placeholder="Outline the core research problem, methodology, and expected academic contributions..."
              className="w-full border border-[#e5e5e5] rounded-lg p-3 text-[14px] text-[#0a0a0a] focus:border-[#171717] focus:outline-none resize-none"
            />
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[#171717] mb-1">
              Research Tags (comma separated)
            </label>
            <input
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="e.g. ML, IoT, Robotics"
              className="w-full border border-[#e5e5e5] rounded-lg px-3 py-2 text-[14px] text-[#0a0a0a] focus:border-[#171717] focus:outline-none"
            />
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-[#e5e5e5] flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-[#e5e5e5] text-[#171717] rounded-lg text-[14px] font-medium hover:bg-[#f5f5f5] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-[#0a0a0a] text-white rounded-lg text-[14px] font-medium hover:bg-[#171717] transition-colors"
            >
              Submit Project
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
