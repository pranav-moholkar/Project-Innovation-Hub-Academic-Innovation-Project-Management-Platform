import React, { useState } from 'react';
import { StudentProfile } from '../types';

interface StudentTrackerViewProps {
  students: StudentProfile[];
  onSelectStudent: (student: StudentProfile) => void;
  onOpenMentorRequest: () => void;
}

export const StudentTrackerView: React.FC<StudentTrackerViewProps> = ({
  students,
  onSelectStudent,
  onOpenMentorRequest,
}) => {
  const [filterDept, setFilterDept] = useState<string>('All');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const filteredStudents = students.filter((s) => {
    if (filterDept !== 'All' && !s.department.includes(filterDept)) return false;
    if (filterStatus !== 'All' && s.status !== filterStatus) return false;
    if (
      searchTerm &&
      !s.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !s.rollNumber.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !s.currentProject.toLowerCase().includes(searchTerm.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  return (
    <div id="screen-student-tracker" className="p-4 md:p-8 flex-1 pb-16 max-w-[1200px] mx-auto w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-4">
        <div>
          <h2 className="text-[28px] md:text-[30px] font-bold text-[#0a0a0a] tracking-tight font-['Inter',sans-serif]">
            Student Research Tracker
          </h2>
          <p className="text-[16px] text-[#565555] mt-1">
            Monitor student milestones, GPA standing, and faculty mentorship allocations.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            id="btn-assign-mentor"
            onClick={onOpenMentorRequest}
            className="px-4 py-2 bg-[#0a0a0a] text-white rounded-lg text-[14px] font-medium hover:bg-[#171717] transition-all flex items-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">person_add</span>
            Assign Mentor
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white border border-[#e5e5e5] rounded-xl p-4 mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#737686] text-[18px]">
              search
            </span>
            <input
              type="text"
              placeholder="Search students..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-1.5 bg-[#f5f5f5] border border-[#e5e5e5] rounded-lg text-[13px] text-[#1a1c1c] focus:bg-white focus:border-[#171717] focus:outline-none w-56"
            />
          </div>

          <select
            value={filterDept}
            onChange={(e) => setFilterDept(e.target.value)}
            className="bg-[#f5f5f5] border border-[#e5e5e5] rounded-lg px-3 py-1.5 text-[13px] text-[#171717] focus:outline-none"
          >
            <option value="All">All Departments</option>
            <option value="CSE">Computer Science (CSE)</option>
            <option value="IT">Information Tech (IT)</option>
            <option value="ECE">Electronics (ECE)</option>
            <option value="ME">Mechanical (ME)</option>
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-[#f5f5f5] border border-[#e5e5e5] rounded-lg px-3 py-1.5 text-[13px] text-[#171717] focus:outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="On Track">On Track</option>
            <option value="Review Pending">Review Pending</option>
            <option value="Attention Needed">Attention Needed</option>
          </select>
        </div>

        <div className="text-[13px] text-[#565555]">
          Showing <span className="font-semibold text-[#0a0a0a]">{filteredStudents.length}</span> students
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-white border border-[#e5e5e5] rounded-xl overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
        <div className="grid grid-cols-[2fr_1.5fr_2fr_1fr_1fr_1fr] gap-4 px-6 py-3.5 border-b border-[#e5e5e5] bg-[#f5f5f5] text-[13px] font-medium text-[#171717]">
          <div>Student Name</div>
          <div>Roll & Dept</div>
          <div>Active Project</div>
          <div>Progress</div>
          <div>GPA / Mentor</div>
          <div className="text-right">Status</div>
        </div>

        <div className="divide-y divide-[#e5e5e5]">
          {filteredStudents.map((student) => (
            <div
              key={student.id}
              onClick={() => onSelectStudent(student)}
              className="grid grid-cols-[2fr_1.5fr_2fr_1fr_1fr_1fr] gap-4 px-6 py-4 items-center hover:bg-[#f9f9f9] transition-colors cursor-pointer"
            >
              {/* Name & Avatar */}
              <div className="flex items-center gap-3">
                <img
                  src={student.avatar}
                  alt={student.name}
                  className="w-9 h-9 rounded-full object-cover border border-[#e5e5e5]"
                />
                <div className="min-w-0">
                  <div className="text-[14px] font-semibold text-[#0a0a0a] truncate">{student.name}</div>
                  <div className="text-[11px] text-[#565555] truncate">{student.email}</div>
                </div>
              </div>

              {/* Roll & Dept */}
              <div>
                <div className="text-[12px] font-mono text-[#0a0a0a] font-medium">{student.rollNumber}</div>
                <div className="text-[11px] text-[#565555] truncate">{student.department}</div>
              </div>

              {/* Current Project */}
              <div className="min-w-0 pr-2">
                <div className="text-[13px] font-medium text-[#0a0a0a] truncate">{student.currentProject}</div>
                <div className="text-[11px] text-[#565555] font-mono">Phase: {student.phase}</div>
              </div>

              {/* Progress */}
              <div>
                <div className="flex justify-between text-[11px] mb-1 font-mono">
                  <span>{student.progress}%</span>
                </div>
                <div className="w-full h-2 bg-[#f5f5f5] rounded-full overflow-hidden border border-[#e5e5e5]">
                  <div
                    className="h-full bg-[#004ac6] rounded-full"
                    style={{ width: `${student.progress}%` }}
                  />
                </div>
              </div>

              {/* GPA / Mentor */}
              <div>
                <div className="text-[13px] font-mono font-semibold text-[#0a0a0a]">{student.gpa.toFixed(2)}</div>
                <div className="text-[11px] text-[#565555] truncate">{student.mentor}</div>
              </div>

              {/* Status */}
              <div className="text-right">
                <span
                  className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-medium border ${
                    student.status === 'On Track'
                      ? 'bg-[#dcfce7] text-[#16a34a] border-[#bbf7d0]'
                      : student.status === 'Review Pending'
                      ? 'bg-[#e2e2e2] text-[#565555] border-[#e5e5e5]'
                      : 'bg-[#ffdad6] text-[#93000a] border-[#fecaca]'
                  }`}
                >
                  {student.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
