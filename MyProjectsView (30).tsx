import React, { useState, useMemo } from 'react';
import { ProjectItem, TaskItem } from '../types';

interface MyProjectsViewProps {
  projects: ProjectItem[];
  tasks: TaskItem[];
  onToggleTask: (taskId: string) => void;
  onOpenManageTasks: () => void;
  onViewProjectDetail: (project: ProjectItem) => void;
  onAddNewProject: () => void;
}

export const MyProjectsView: React.FC<MyProjectsViewProps> = ({
  projects,
  tasks,
  onToggleTask,
  onOpenManageTasks,
  onViewProjectDetail,
  onAddNewProject,
}) => {
  const [sortBy, setSortBy] = useState<'recent' | 'phase' | 'stars'>('recent');
  const [displayCount, setDisplayCount] = useState<number>(4);

  // Sort projects
  const sortedProjects = useMemo(() => {
    const list = [...projects];
    if (sortBy === 'phase') {
      return list.sort((a, b) => b.phaseNumber - a.phaseNumber);
    }
    if (sortBy === 'stars') {
      return list.sort((a, b) => b.stars - a.stars);
    }
    return list; // 'recent'
  }, [projects, sortBy]);

  const visibleProjects = sortedProjects.slice(0, displayCount);

  // Total commits & citations
  const totalCommits = projects.reduce((sum, p) => sum + p.commitsCount, 0);
  const totalPapers = projects.reduce((sum, p) => sum + p.papersCitedCount, 0);

  // Render 6-segment progress bar
  const renderPhaseProgressBar = (phaseNumber: number, phaseName: string) => {
    const percentage = Math.round((phaseNumber / 6) * 100);
    const totalPhases = 6;

    return (
      <div className="mb-4">
        <div className="flex justify-between text-[11px] text-[#565555] mb-1.5 font-medium">
          <span>Phase {phaseNumber}: {phaseName}</span>
          <span className="font-['Geist_Mono',monospace] text-[12px]">{percentage}%</span>
        </div>
        <div className="flex gap-1 h-2">
          {Array.from({ length: totalPhases }).map((_, index) => {
            const isFilled = index < phaseNumber;
            const isFirst = index === 0;
            const isLast = index === totalPhases - 1;

            return (
              <div
                key={index}
                className={`flex-1 transition-all duration-300 ${
                  isFilled ? 'bg-[#004ac6]' : 'bg-[#e8e8e8]'
                } ${isFirst ? 'rounded-l-full' : ''} ${isLast ? 'rounded-r-full' : ''}`}
              />
            );
          })}
        </div>
      </div>
    );
  };

  // Render 6 stars rating
  const renderStarRating = (filledCount: number) => {
    return (
      <div className="flex text-[#eab308]">
        {Array.from({ length: 6 }).map((_, idx) => {
          const isFilled = idx < filledCount;
          return (
            <span
              key={idx}
              className={`material-symbols-outlined text-[16px] ${
                isFilled ? 'fill text-[#eab308]' : 'text-[#c8c8c8]'
              }`}
            >
              star
            </span>
          );
        })}
      </div>
    );
  };

  return (
    <div id="screen-my-projects" className="p-4 md:p-8 flex-1 pb-16 max-w-[1200px] mx-auto w-full">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-4">
        <div>
          <h2 className="text-[28px] md:text-[30px] font-bold text-[#0a0a0a] tracking-tight font-['Inter',sans-serif]">
            My Projects
          </h2>
          <p className="text-[16px] text-[#565555] mt-1">
            Manage and track your active research repositories.
          </p>
        </div>

        <div>
          <select
            id="sort-projects-dropdown"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-white border border-[#e5e5e5] rounded-lg px-3 py-2 text-[14px] font-medium text-[#171717] focus:border-[#171717] focus:outline-none shadow-xs cursor-pointer"
          >
            <option value="recent">Sort by: Recent</option>
            <option value="phase">Sort by: Phase</option>
            <option value="stars">Sort by: Evaluation Score</option>
          </select>
        </div>
      </div>

      {/* Main Grid: 8 Cols (Cards) + 4 Cols (Sidebar) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left / Main: Project Repository Cards (8 cols) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              id={`project-card-${project.id}`}
              className="bg-white border border-[#e5e5e5] rounded-xl p-6 hover:shadow-sm transition-all"
            >
              <div className="flex justify-between items-start mb-3 gap-4">
                <div>
                  <div className="flex items-center gap-2.5 mb-2 flex-wrap">
                    <h3 className="text-[18px] md:text-[20px] font-semibold text-[#0a0a0a] font-['Inter',sans-serif]">
                      {project.title}
                    </h3>
                    {project.status === 'Approved' ? (
                      <span className="bg-[#dcfce7] text-[#16a34a] px-2.5 py-0.5 rounded-full text-[11px] font-medium border border-[#16a34a]/20">
                        Approved
                      </span>
                    ) : (
                      <span className="bg-[#e8e8e8] text-[#565555] px-2.5 py-0.5 rounded-full text-[11px] font-medium border border-[#e5e5e5]">
                        Pending Review
                      </span>
                    )}
                  </div>
                  <p className="text-[14px] text-[#565555] leading-relaxed line-clamp-2">
                    {project.abstract}
                  </p>
                </div>

                <div className="shrink-0 pt-1">
                  {renderStarRating(project.stars)}
                </div>
              </div>

              {/* 6-Phase Progress Bar */}
              {renderPhaseProgressBar(project.phaseNumber, project.phase)}

              {/* Tags & View Repository Link */}
              <div className="flex items-center gap-2 flex-wrap pt-2">
                {project.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="bg-[#f5f5f5] text-[#171717] px-3 py-1 rounded-full text-[11px] border border-[#e5e5e5] flex items-center gap-1.5"
                  >
                    {tag.color && (
                      <div className={`w-2 h-2 rounded-full ${tag.color}`} />
                    )}
                    <span>{tag.label}</span>
                  </span>
                ))}

                <div className="flex-1" />

                <button
                  id={`btn-view-repo-${project.id}`}
                  onClick={() => onViewProjectDetail(project)}
                  className="text-[#004ac6] text-[14px] font-medium hover:underline flex items-center gap-1 cursor-pointer"
                >
                  View Repository{' '}
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </button>
              </div>
            </article>
          ))}

          {/* Load More Repositories CTA */}
          {visibleProjects.length < sortedProjects.length ? (
            <button
              id="btn-load-more-repos"
              onClick={() => setDisplayCount(sortedProjects.length)}
              className="w-full py-3.5 border border-[#e5e5e5] border-dashed rounded-xl text-[#565555] hover:bg-[#f5f5f5] hover:text-[#0a0a0a] transition-colors text-[14px] font-medium flex justify-center items-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">add_circle</span>
              Load More Repositories ({sortedProjects.length - visibleProjects.length} remaining)
            </button>
          ) : (
            <button
              id="btn-create-another-repo"
              onClick={onAddNewProject}
              className="w-full py-3.5 border border-[#e5e5e5] border-dashed rounded-xl text-[#565555] hover:bg-[#f5f5f5] hover:text-[#0a0a0a] transition-colors text-[14px] font-medium flex justify-center items-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">add_circle</span>
              Create New Research Repository
            </button>
          )}
        </div>

        {/* Right: Sidebar with Next Deadline & Bento Quick Stats (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Next Deadline Card */}
          <div
            id="next-deadline-card"
            className="bg-white border border-[#e5e5e5] rounded-xl p-6 hover:shadow-xs transition-shadow"
          >
            <h3 className="text-[13px] font-semibold text-[#565555] uppercase tracking-wider mb-4 font-['Inter',sans-serif]">
              Next Deadline
            </h3>

            <div className="flex items-center justify-between mb-4 pb-4 border-b border-[#e5e5e5]">
              <div>
                <p className="text-[18px] font-semibold text-[#0a0a0a]">Phase 4 Submission</p>
                <p className="text-[12px] text-[#565555]">Drone Swarm Navigation</p>
              </div>
              <div className="text-right">
                <div className="text-[28px] font-bold text-[#ea580c] font-['Geist_Mono',monospace] leading-none">
                  14
                </div>
                <div className="text-[11px] text-[#565555] mt-1">Days left</div>
              </div>
            </div>

            {/* Checklist items */}
            <div className="space-y-3">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  onClick={() => onToggleTask(task.id)}
                  className="flex items-start gap-2.5 cursor-pointer group"
                >
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onToggleTask(task.id)}
                    className="mt-0.5 rounded-sm border-[#e5e5e5] text-[#004ac6] focus:ring-[#004ac6] w-4 h-4 cursor-pointer"
                  />
                  <label
                    className={`text-[14px] text-[#171717] leading-tight cursor-pointer ${
                      task.completed ? 'line-through text-[#737686]' : ''
                    }`}
                  >
                    {task.title}
                  </label>
                </div>
              ))}
            </div>

            <button
              id="btn-manage-tasks"
              onClick={onOpenManageTasks}
              className="w-full mt-6 bg-[#f5f5f5] border border-[#e5e5e5] text-[#171717] font-medium text-[14px] py-2 rounded-lg hover:bg-[#e5e5e5] hover:border-[#737686] transition-colors cursor-pointer"
            >
              Manage Tasks
            </button>
          </div>

          {/* Quick Stats Bento (Commits + Papers cited) */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white border border-[#e5e5e5] rounded-xl p-5 flex flex-col items-center justify-center text-center hover:shadow-xs transition-shadow">
              <span className="material-symbols-outlined text-[#737686] mb-2 text-[26px]">
                code_blocks
              </span>
              <div className="text-[24px] font-bold text-[#0a0a0a] font-['Geist_Mono',monospace]">
                {totalCommits}
              </div>
              <div className="text-[11px] text-[#565555] mt-0.5">Commits this week</div>
            </div>

            <div className="bg-white border border-[#e5e5e5] rounded-xl p-5 flex flex-col items-center justify-center text-center hover:shadow-xs transition-shadow">
              <span className="material-symbols-outlined text-[#737686] mb-2 text-[26px]">
                library_books
              </span>
              <div className="text-[24px] font-bold text-[#0a0a0a] font-['Geist_Mono',monospace]">
                {totalPapers}
              </div>
              <div className="text-[11px] text-[#565555] mt-0.5">Papers cited</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
