import React, { useState } from 'react';
import { TaskItem } from '../types';

interface ManageTasksModalProps {
  isOpen: boolean;
  onClose: () => void;
  tasks: TaskItem[];
  onToggleTask: (id: string) => void;
  onAddTask: (title: string, dueDate: string) => void;
  onDeleteTask: (id: string) => void;
}

export const ManageTasksModal: React.FC<ManageTasksModalProps> = ({
  isOpen,
  onClose,
  tasks,
  onToggleTask,
  onAddTask,
  onDeleteTask,
}) => {
  const [newTitle, setNewTitle] = useState('');
  const [newDueDate, setNewDueDate] = useState('2026-09-15');

  if (!isOpen) return null;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddTask(newTitle.trim(), newDueDate);
    setNewTitle('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <div
        id="modal-manage-tasks"
        className="bg-white border border-[#e5e5e5] rounded-xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-150"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#e5e5e5] bg-[#f5f5f5] flex justify-between items-center">
          <div>
            <h3 className="text-[18px] font-bold text-[#0a0a0a]">Research Milestone Tasks</h3>
            <p className="text-[12px] text-[#565555]">Phase 4: Drone Swarm Navigation deliverables</p>
          </div>
          <button
            onClick={onClose}
            className="text-[#737686] hover:text-[#0a0a0a] p-1 rounded-md transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Task List */}
        <div className="p-6 space-y-4 max-h-80 overflow-y-auto">
          <div className="space-y-2">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between p-3 border border-[#e5e5e5] rounded-lg hover:bg-[#f9f9f9] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1 pr-2">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onToggleTask(task.id)}
                    className="rounded-sm border-[#e5e5e5] text-[#004ac6] focus:ring-[#004ac6] w-4 h-4 cursor-pointer"
                  />
                  <div className="min-w-0">
                    <p
                      className={`text-[14px] text-[#171717] truncate ${
                        task.completed ? 'line-through text-[#737686]' : ''
                      }`}
                    >
                      {task.title}
                    </p>
                    <span className="text-[11px] text-[#565555]">Due: {task.dueDate}</span>
                  </div>
                </div>
                <button
                  onClick={() => onDeleteTask(task.id)}
                  className="text-[#737686] hover:text-[#ba1a1a] p-1 transition-colors"
                  title="Remove Task"
                >
                  <span className="material-symbols-outlined text-[18px]">delete</span>
                </button>
              </div>
            ))}
          </div>

          {/* Add New Task Form */}
          <form onSubmit={handleAdd} className="pt-4 border-t border-[#e5e5e5] flex gap-2">
            <input
              type="text"
              required
              placeholder="Add new deliverable or task..."
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="flex-1 border border-[#e5e5e5] rounded-lg px-3 py-1.5 text-[13px] text-[#0a0a0a] focus:border-[#171717] focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 py-1.5 bg-[#0a0a0a] text-white text-[13px] font-medium rounded-lg hover:bg-[#171717] transition-colors"
            >
              Add
            </button>
          </form>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-[#e5e5e5] bg-[#f5f5f5] flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-white border border-[#e5e5e5] text-[#171717] rounded-lg text-[13px] font-medium hover:bg-[#f5f5f5] transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
