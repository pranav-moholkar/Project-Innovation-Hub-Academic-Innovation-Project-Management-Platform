import React, { useState, useMemo } from 'react';
import { ProjectItem, ProjectPhase } from '../types';

interface ReviewQueueViewProps {
  projects: ProjectItem[];
  onUpdateProjectEvaluation: (
    projectId: string,
    evaluation: {
      technicalDepth: number;
      innovation: number;
      methodology: number;
      feasibility: number;
      notes: string;
      isSubmitted: boolean;
    }
  ) => void;
  onApproveProject: (projectId: string) => void;
  onViewProjectDetail: (project: ProjectItem) => void;
}

export const ReviewQueueView: React.FC<ReviewQueueViewProps> = ({
  projects,
  onUpdateProjectEvaluation,
  onApproveProject,
  onViewProjectDetail,
}) => {
  // Select first project by default
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    projects[0]?.id || ''
  );

  // Rubric sliders state
  const selectedProject = useMemo(() => {
    return projects.find((p) => p.id === selectedProjectId) || projects[0];
  }, [projects, selectedProjectId]);

  const [techDepth, setTechDepth] = useState<number>(
    selectedProject?.evaluation?.technicalDepth ?? 8
  );
  const [innovation, setInnovation] = useState<number>(
    selectedProject?.evaluation?.innovation ?? 7
  );
  const [methodology, setMethodology] = useState<number>(
    selectedProject?.evaluation?.methodology ?? 9
  );
  const [feasibility, setFeasibility] = useState<number>(
    selectedProject?.evaluation?.feasibility ?? 6
  );
  const [notes, setNotes] = useState<string>(
    selectedProject?.evaluation?.notes ?? ''
  );

  // Filter & Sort state
  const [phaseFilter, setPhaseFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'id' | 'title' | 'phase'>('id');
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  // Sync sliders when selected project changes
  const handleSelectProject = (project: ProjectItem) => {
    setSelectedProjectId(project.id);
    setTechDepth(project.evaluation?.technicalDepth ?? 8);
    setInnovation(project.evaluation?.innovation ?? 7);
    setMethodology(project.evaluation?.methodology ?? 9);
    setFeasibility(project.evaluation?.feasibility ?? 6);
    setNotes(project.evaluation?.notes ?? '');
  };

  // Dynamic composite score calculation (average of 4 rubric dimensions)
  const compositeScore = useMemo(() => {
    const avg = (techDepth + innovation + methodology + feasibility) / 4;
    return avg.toFixed(1);
  }, [techDepth, innovation, methodology, feasibility]);

  // Handle Save Draft
  const handleSaveDraft = () => {
    if (!selectedProject) return;
    onUpdateProjectEvaluation(selectedProject.id, {
      technicalDepth: techDepth,
      innovation,
      methodology,
      feasibility,
      notes,
      isSubmitted: false,
    });
    showNotice(`Draft evaluation saved for ${selectedProject.code}`);
  };

  // Handle Submit Evaluation
  const handleSubmitEvaluation = () => {
    if (!selectedProject) return;
    onUpdateProjectEvaluation(selectedProject.id, {
      technicalDepth: techDepth,
      innovation,
      methodology,
      feasibility,
      notes,
      isSubmitted: true,
    });
    showNotice(`Evaluation finalized and submitted for ${selectedProject.code}!`);
  };

  const showNotice = (msg: string) => {
    setActionNotice(msg);
    setTimeout(() => setActionNotice(null), 3500);
  };

  // Filtered projects
  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      if (phaseFilter === 'All') return true;
      return p.phase === phaseFilter;
    });
  }, [projects, phaseFilter]);

  const renderPhaseBadge = (phase: ProjectPhase) => {
    switch (phase) {
      case 'Proposal':
        return (
          <span className="bg-[#dcfce7] text-[#16a34a] px-2.5 py-1 rounded-full text-[11px] font-medium border border-[#bbf7d0] whitespace-nowrap inline-block">
            Proposal
          </span>
        );
      case 'Mid-term':
        return (
          <span className="bg-[#e2e2e2] text-[#565555] px-2.5 py-1 rounded-full text-[11px] font-medium border border-[#e5e5e5] whitespace-nowrap inline-block">
            Mid-term
          </span>
        );
      case 'Final':
        return (
          <span className="bg-[#ffdad6] text-[#93000a] px-2.5 py-1 rounded-full text-[11px] font-medium border border-[#fecaca] whitespace-nowrap inline-block">
            Final
          </span>
        );
      case 'Literature Review':
      case 'Data Collection':
      case 'Implementation':
      default:
        return (
          <span className="bg-[#f3f3f4] text-[#434655] px-2.5 py-1 rounded-full text-[11px] font-medium border border-[#c3c6d7] whitespace-nowrap inline-block">
            {phase}
          </span>
        );
    }
  };

  return (
    <div id="screen-faculty-review-queue" className="p-4 md:p-8 flex-1 pb-16 w-full flex flex-col lg:flex-row gap-6 max-w-[1400px] mx-auto">
      {/* Toast Notice */}
      {actionNotice && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0a0a0a] text-white px-4 py-3 rounded-lg shadow-xl border border-white/20 text-[14px] flex items-center gap-2 animate-in fade-in duration-200">
          <span className="material-symbols-outlined text-[18px] text-[#16a34a]">check_circle</span>
          <span>{actionNotice}</span>
        </div>
      )}

      {/* Left Column: Queue Table */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header & Controls */}
        <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
          <div>
            <h2 className="text-[28px] md:text-[30px] font-bold text-[#0a0a0a] font-['Inter',sans-serif] tracking-tight">
              Faculty Review Queue
            </h2>
            <p className="text-[14px] text-[#565555] mt-0.5">
              Pending project submissions requiring evaluation and approval.
            </p>
          </div>

          <div className="flex items-center gap-2 relative">
            {/* Filter Button */}
            <div className="relative">
              <button
                id="btn-queue-filter"
                onClick={() => {
                  setShowFilterDropdown(!showFilterDropdown);
                  setShowSortDropdown(false);
                }}
                className="bg-white border border-[#e5e5e5] text-[#171717] text-[14px] font-medium py-2 px-4 rounded-lg hover:bg-[#f5f5f5] hover:shadow-xs transition-all flex items-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">filter_list</span>
                Filter
                {phaseFilter !== 'All' && (
                  <span className="w-2 h-2 rounded-full bg-[#004ac6]"></span>
                )}
              </button>

              {showFilterDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-[#e5e5e5] rounded-xl shadow-lg z-30 p-2 text-[13px]">
                  <div className="px-3 py-1 text-[11px] font-semibold text-[#737686] uppercase">Filter Phase</div>
                  {['All', 'Proposal', 'Literature Review', 'Mid-term', 'Data Collection', 'Final'].map((phase) => (
                    <button
                      key={phase}
                      onClick={() => {
                        setPhaseFilter(phase);
                        setShowFilterDropdown(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 rounded-md ${
                        phaseFilter === phase ? 'bg-[#f5f5f5] font-semibold text-[#0a0a0a]' : 'text-[#565555] hover:bg-[#f5f5f5]'
                      }`}
                    >
                      {phase}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Sort Button */}
            <div className="relative">
              <button
                id="btn-queue-sort"
                onClick={() => {
                  setShowSortDropdown(!showSortDropdown);
                  setShowFilterDropdown(false);
                }}
                className="bg-white border border-[#e5e5e5] text-[#171717] text-[14px] font-medium py-2 px-4 rounded-lg hover:bg-[#f5f5f5] hover:shadow-xs transition-all flex items-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">sort</span>
                Sort
              </button>

              {showSortDropdown && (
                <div className="absolute right-0 mt-2 w-44 bg-white border border-[#e5e5e5] rounded-xl shadow-lg z-30 p-2 text-[13px]">
                  <div className="px-3 py-1 text-[11px] font-semibold text-[#737686] uppercase">Sort By</div>
                  <button
                    onClick={() => {
                      setSortBy('id');
                      setShowSortDropdown(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 rounded-md ${sortBy === 'id' ? 'bg-[#f5f5f5] font-semibold text-[#0a0a0a]' : 'text-[#565555] hover:bg-[#f5f5f5]'}`}
                  >
                    Project ID
                  </button>
                  <button
                    onClick={() => {
                      setSortBy('title');
                      setShowSortDropdown(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 rounded-md ${sortBy === 'title' ? 'bg-[#f5f5f5] font-semibold text-[#0a0a0a]' : 'text-[#565555] hover:bg-[#f5f5f5]'}`}
                  >
                    Title
                  </button>
                  <button
                    onClick={() => {
                      setSortBy('phase');
                      setShowSortDropdown(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 rounded-md ${sortBy === 'phase' ? 'bg-[#f5f5f5] font-semibold text-[#0a0a0a]' : 'text-[#565555] hover:bg-[#f5f5f5]'}`}
                  >
                    Phase
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Table Container Card */}
        <div
          id="review-queue-table-card"
          className="bg-white border border-[#e5e5e5] rounded-xl flex flex-col flex-1 overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.02)]"
        >
          {/* Table Header */}
          <div className="grid grid-cols-[1.2fr_2.5fr_1.5fr_1fr_1.5fr] gap-4 px-6 py-3.5 border-b border-[#e5e5e5] bg-[#f5f5f5] text-[13px] font-medium text-[#171717] items-center">
            <div>Project ID</div>
            <div>Title</div>
            <div>Student Leader</div>
            <div>Phase</div>
            <div className="text-right">Action</div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-[#e5e5e5] overflow-y-auto">
            {filteredProjects.length === 0 ? (
              <div className="p-8 text-center text-[#565555]">
                No projects match the selected filter.
              </div>
            ) : (
              filteredProjects.map((project) => {
                const isSelected = selectedProject?.id === project.id;
                return (
                  <div
                    key={project.id}
                    id={`queue-row-${project.id}`}
                    onClick={() => handleSelectProject(project)}
                    className={`grid grid-cols-[1.2fr_2.5fr_1.5fr_1fr_1.5fr] gap-4 px-6 py-4 items-center transition-colors group cursor-pointer ${
                      isSelected
                        ? 'bg-[#fdfdfd] ring-1 ring-inset ring-[#004ac6]/30'
                        : 'bg-white hover:bg-[#f5f5f5]'
                    }`}
                  >
                    {/* Project ID */}
                    <div className="font-['Geist_Mono',monospace] text-[13px] text-[#565555] font-medium truncate">
                      {project.code}
                    </div>

                    {/* Title */}
                    <div
                      className="text-[14px] font-medium text-[#0a0a0a] pr-2 truncate"
                      title={project.title}
                    >
                      {project.title}
                    </div>

                    {/* Student Leader */}
                    <div className="text-[14px] text-[#171717] flex items-center gap-2 truncate">
                      <div className="w-6 h-6 rounded-full bg-[#e2e2e2] flex items-center justify-center text-[11px] font-medium shrink-0">
                        {project.studentLeader.initials}
                      </div>
                      <span className="truncate">{project.studentLeader.name}</span>
                    </div>

                    {/* Phase */}
                    <div>{renderPhaseBadge(project.phase)}</div>

                    {/* Actions */}
                    <div className="flex items-center justify-end gap-2" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => {
                          handleSelectProject(project);
                          onViewProjectDetail(project);
                        }}
                        className="bg-white border border-[#e5e5e5] text-[#171717] text-[13px] font-medium py-1.5 px-3 rounded-lg hover:border-[#171717] transition-colors cursor-pointer"
                      >
                        Review
                      </button>
                      <button
                        onClick={() => onApproveProject(project.id)}
                        className={`text-white text-[13px] font-medium py-1.5 px-3 rounded-lg transition-opacity cursor-pointer ${
                          project.status === 'Approved'
                            ? 'bg-[#16a34a] hover:bg-[#15803d]'
                            : 'bg-[#0a0a0a] hover:opacity-90'
                        }`}
                      >
                        {project.status === 'Approved' ? 'Approved' : 'Approve'}
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Table Footer / Pagination */}
          <div className="border-t border-[#e5e5e5] px-6 py-3 bg-[#f5f5f5] flex justify-between items-center text-[12px] text-[#565555]">
            <div>
              Showing {filteredProjects.length > 0 ? `1-${filteredProjects.length}` : '0'} of 24 submissions
            </div>
            <div className="flex gap-1 items-center">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="p-1 rounded hover:bg-[#e5e5e5] text-[#565555] disabled:opacity-40"
              >
                <span className="material-symbols-outlined text-[18px]">chevron_left</span>
              </button>
              <button
                onClick={() => setCurrentPage(1)}
                className={`p-1 px-2.5 rounded text-[12px] font-medium ${
                  currentPage === 1 ? 'bg-white border border-[#e5e5e5] text-[#0a0a0a]' : 'hover:bg-[#e5e5e5] text-[#565555]'
                }`}
              >
                1
              </button>
              <button
                onClick={() => setCurrentPage(2)}
                className={`p-1 px-2.5 rounded text-[12px] font-medium ${
                  currentPage === 2 ? 'bg-white border border-[#e5e5e5] text-[#0a0a0a]' : 'hover:bg-[#e5e5e5] text-[#565555]'
                }`}
              >
                2
              </button>
              <button
                onClick={() => setCurrentPage(3)}
                className={`p-1 px-2.5 rounded text-[12px] font-medium ${
                  currentPage === 3 ? 'bg-white border border-[#e5e5e5] text-[#0a0a0a]' : 'hover:bg-[#e5e5e5] text-[#565555]'
                }`}
              >
                3
              </button>
              <button
                onClick={() => setCurrentPage(Math.min(3, currentPage + 1))}
                disabled={currentPage === 3}
                className="p-1 rounded hover:bg-[#e5e5e5] text-[#565555] disabled:opacity-40"
              >
                <span className="material-symbols-outlined text-[18px]">chevron_right</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Rubric Evaluation Panel (Sticky contextual pane) */}
      <aside
        id="rubric-evaluation-panel"
        className="w-full lg:w-80 shrink-0 flex flex-col gap-4"
      >
        <div className="bg-white border border-[#e5e5e5] rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.02)] flex flex-col overflow-hidden">
          {/* Panel Header */}
          <div className="p-4 border-b border-[#e5e5e5] bg-[#f5f5f5] flex justify-between items-center">
            <h3 className="text-[14px] font-semibold text-[#0a0a0a]">Rubric Evaluation</h3>
            <span className="text-[11px] text-[#565555] bg-white px-2 py-1 rounded border border-[#e5e5e5] font-mono font-medium">
              {selectedProject?.code || 'Select project'}
            </span>
          </div>

          {/* Panel Scrollable Content */}
          <div className="p-5 flex flex-col gap-6">
            {/* Overall Score Indicator */}
            <div className="flex items-center justify-between pb-2 border-b border-[#e5e5e5]">
              <div className="text-[14px] text-[#171717] font-medium">Composite Score</div>
              <div className="text-[30px] font-bold text-[#0a0a0a] font-['Inter',sans-serif]">
                {compositeScore}
                <span className="text-[14px] text-[#565555] font-normal">/10</span>
              </div>
            </div>

            {/* Sliders */}
            <div className="flex flex-col gap-5">
              {/* Metric 1: Technical Depth */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-end">
                  <label className="text-[13px] font-medium text-[#171717]">Technical Depth</label>
                  <span className="text-[13px] font-mono font-semibold text-[#565555]">{techDepth}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={techDepth}
                  onChange={(e) => setTechDepth(parseInt(e.target.value))}
                  className="w-full cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-[#565555]">
                  <span>Superficial</span>
                  <span>Rigorous</span>
                </div>
              </div>

              {/* Metric 2: Innovation */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-end">
                  <label className="text-[13px] font-medium text-[#171717]">Innovation</label>
                  <span className="text-[13px] font-mono font-semibold text-[#565555]">{innovation}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={innovation}
                  onChange={(e) => setInnovation(parseInt(e.target.value))}
                  className="w-full cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-[#565555]">
                  <span>Derivative</span>
                  <span>Novel</span>
                </div>
              </div>

              {/* Metric 3: Methodology */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-end">
                  <label className="text-[13px] font-medium text-[#171717]">Methodology</label>
                  <span className="text-[13px] font-mono font-semibold text-[#565555]">{methodology}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={methodology}
                  onChange={(e) => setMethodology(parseInt(e.target.value))}
                  className="w-full cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-[#565555]">
                  <span>Flawed</span>
                  <span>Robust</span>
                </div>
              </div>

              {/* Metric 4: Feasibility */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-end">
                  <label className="text-[13px] font-medium text-[#171717]">Feasibility</label>
                  <span className="text-[13px] font-mono font-semibold text-[#565555]">{feasibility}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={feasibility}
                  onChange={(e) => setFeasibility(parseInt(e.target.value))}
                  className="w-full cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-[#565555]">
                  <span>Unrealistic</span>
                  <span>Achievable</span>
                </div>
              </div>
            </div>

            {/* Notes Area */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[13px] font-medium text-[#171717]">Reviewer Notes</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Enter specific feedback for the student..."
                rows={4}
                className="w-full border border-[#e5e5e5] rounded-lg p-3 text-[13px] text-[#0a0a0a] focus:border-[#171717] focus:outline-none resize-none bg-white transition-colors placeholder:text-[#737686]"
              />
            </div>
          </div>

          {/* Panel Footer Actions */}
          <div className="p-4 border-t border-[#e5e5e5] bg-[#f5f5f5] flex gap-3">
            <button
              id="btn-save-draft-rubric"
              onClick={handleSaveDraft}
              className="flex-1 bg-white border border-[#e5e5e5] text-[#171717] text-[13px] font-medium py-2 rounded-lg hover:border-[#171717] transition-colors cursor-pointer"
            >
              Save Draft
            </button>
            <button
              id="btn-submit-evaluation-rubric"
              onClick={handleSubmitEvaluation}
              className="flex-1 bg-[#0a0a0a] text-white text-[13px] font-medium py-2 rounded-lg hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer"
            >
              Submit Evaluation
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
};
