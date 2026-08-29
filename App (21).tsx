/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { NavView, UserRole, ProjectItem, TaskItem, SystemAlert, StudentProfile, ThemeMode } from './types';
import {
  INITIAL_PROJECTS,
  INITIAL_ALERTS,
  DEPARTMENT_METRICS,
  INITIAL_TASKS,
  INITIAL_STUDENTS,
} from './data/initialData';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { OverviewView } from './components/OverviewView';
import { ReviewQueueView } from './components/ReviewQueueView';
import { MyProjectsView } from './components/MyProjectsView';
import { StudentTrackerView } from './components/StudentTrackerView';
import { NewProjectModal } from './components/NewProjectModal';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ManageTasksModal } from './components/ManageTasksModal';
import { RoleSwitcherModal } from './components/RoleSwitcherModal';
import { ExportReportModal } from './components/ExportReportModal';
import { AuditLogsModal } from './components/AuditLogsModal';
import { HelpCenterModal } from './components/HelpCenterModal';
import { SettingsModal } from './components/SettingsModal';

export default function App() {
  // Theme State
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const savedTheme = localStorage.getItem('aprs_theme');
    if (savedTheme === 'dark' || savedTheme === 'light') {
      return savedTheme;
    }
    if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  });

  // Sync theme with document class and localStorage
  useEffect(() => {
    localStorage.setItem('aprs_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Navigation & Role State
  const [currentView, setCurrentView] = useState<NavView>('overview');
  const [userRole, setUserRole] = useState<UserRole>('admin');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Persistent Projects State
  const [projects, setProjects] = useState<ProjectItem[]>(() => {
    const saved = localStorage.getItem('aprs_projects_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to load saved projects', e);
      }
    }
    return INITIAL_PROJECTS;
  });

  // Persistent Tasks State
  const [tasks, setTasks] = useState<TaskItem[]>(() => {
    const saved = localStorage.getItem('aprs_tasks_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to load saved tasks', e);
      }
    }
    return INITIAL_TASKS;
  });

  // Alerts State
  const [alerts, setAlerts] = useState<SystemAlert[]>(INITIAL_ALERTS);

  // Students State
  const [students, setStudents] = useState<StudentProfile[]>(INITIAL_STUDENTS);

  // Modals state
  const [isNewProjectOpen, setIsNewProjectOpen] = useState(false);
  const [selectedProjectForDetail, setSelectedProjectForDetail] = useState<ProjectItem | null>(null);
  const [isManageTasksOpen, setIsManageTasksOpen] = useState(false);
  const [isRoleSwitcherOpen, setIsRoleSwitcherOpen] = useState(false);
  const [isExportReportOpen, setIsExportReportOpen] = useState(false);
  const [isAuditLogsOpen, setIsAuditLogsOpen] = useState(false);
  const [isHelpCenterOpen, setIsHelpCenterOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Save to local storage on updates
  useEffect(() => {
    localStorage.setItem('aprs_projects_v1', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('aprs_tasks_v1', JSON.stringify(tasks));
  }, [tasks]);

  // Project handlers
  const handleAddProject = (newProjData: Omit<ProjectItem, 'id'>) => {
    const newProj: ProjectItem = {
      ...newProjData,
      id: `proj-${Date.now()}`,
    };
    setProjects((prev) => [newProj, ...prev]);

    // Add alert
    const newAlert: SystemAlert = {
      id: `alert-${Date.now()}`,
      type: 'info',
      message: `New research proposal registered: ${newProj.code} - ${newProj.title.substring(0, 40)}...`,
      timeAgo: 'Just now',
      read: false,
      timestamp: Date.now(),
    };
    setAlerts((prev) => [newAlert, ...prev]);
  };

  const handleUpdateProjectEvaluation = (
    projectId: string,
    evalData: {
      technicalDepth: number;
      innovation: number;
      methodology: number;
      feasibility: number;
      notes: string;
      isSubmitted: boolean;
    }
  ) => {
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id === projectId) {
          const avg = (evalData.technicalDepth + evalData.innovation + evalData.methodology + evalData.feasibility) / 4;
          const stars = Math.min(6, Math.max(1, Math.round((avg / 10) * 6)));
          return {
            ...p,
            evaluation: {
              ...evalData,
              lastUpdated: new Date().toISOString().split('T')[0],
            },
            stars,
            status: evalData.isSubmitted ? 'Approved' : p.status,
            updatedAt: new Date().toISOString().split('T')[0],
          };
        }
        return p;
      })
    );
  };

  const handleApproveProject = (projectId: string) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === projectId ? { ...p, status: 'Approved' } : p))
    );
  };

  // Task handlers
  const handleToggleTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleAddTask = (title: string, dueDate: string) => {
    const newTask: TaskItem = {
      id: `task-${Date.now()}`,
      title,
      dueDate,
      completed: false,
      projectId: 'proj-5',
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  };

  // Filter projects by global search query
  const searchedProjects = projects.filter((p) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.code.toLowerCase().includes(q) ||
      p.studentLeader.name.toLowerCase().includes(q) ||
      p.department.toLowerCase().includes(q)
    );
  });

  // Switch role and update view context comfortably
  const handleSelectRole = (role: UserRole) => {
    setUserRole(role);
    if (role === 'admin') setCurrentView('overview');
    else if (role === 'faculty') setCurrentView('queue');
    else if (role === 'student') setCurrentView('projects');
  };

  return (
    <div className={`${theme === 'dark' ? 'dark' : ''} bg-[#f9f9f9] text-[#1a1c1c] min-h-screen flex selection:bg-[#2563eb] selection:text-white font-['Inter',sans-serif]`}>
      {/* Left Sidebar Navigation */}
      <Sidebar
        currentView={currentView}
        setCurrentView={setCurrentView}
        userRole={userRole}
        onOpenNewProject={() => setIsNewProjectOpen(true)}
        onOpenHelp={() => setIsHelpCenterOpen(true)}
        onOpenMentorRequest={() => {
          alert('Mentor consultation request form submitted to department faculty coordinator.');
        }}
        isOpenMobile={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      {/* Main Content Workspace */}
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen w-full relative min-w-0">
        {/* Top Navigation Bar */}
        <Header
          userRole={userRole}
          setUserRole={handleSelectRole}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onOpenRoleSwitcher={() => setIsRoleSwitcherOpen(true)}
          onOpenSettings={() => setIsSettingsOpen(true)}
          alerts={alerts}
          onOpenMobileMenu={() => setIsMobileSidebarOpen(true)}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />

        {/* Dynamic Screen Renderer */}
        <main className="flex-1 flex flex-col w-full overflow-x-hidden">
          {currentView === 'overview' && (
            <OverviewView
              departmentMetrics={DEPARTMENT_METRICS}
              alerts={alerts}
              projects={searchedProjects}
              onExportReport={() => setIsExportReportOpen(true)}
              onSelectDepartmentFilter={(dept) => {
                if (dept !== 'All') {
                  setSearchQuery(dept.split(' ')[0]);
                }
              }}
              onViewAllLogs={() => setIsAuditLogsOpen(true)}
            />
          )}

          {currentView === 'queue' && (
            <ReviewQueueView
              projects={searchedProjects}
              onUpdateProjectEvaluation={handleUpdateProjectEvaluation}
              onApproveProject={handleApproveProject}
              onViewProjectDetail={(project) => setSelectedProjectForDetail(project)}
            />
          )}

          {currentView === 'projects' && (
            <MyProjectsView
              projects={searchedProjects}
              tasks={tasks}
              onToggleTask={handleToggleTask}
              onOpenManageTasks={() => setIsManageTasksOpen(true)}
              onViewProjectDetail={(project) => setSelectedProjectForDetail(project)}
              onAddNewProject={() => setIsNewProjectOpen(true)}
            />
          )}

          {currentView === 'tracker' && (
            <StudentTrackerView
              students={students}
              onSelectStudent={(student) => {
                const found = projects.find((p) => p.title.toLowerCase().includes(student.currentProject.toLowerCase().substring(0, 15)));
                if (found) {
                  setSelectedProjectForDetail(found);
                } else {
                  alert(`Student profile: ${student.name} (${student.rollNumber}) - GPA: ${student.gpa}`);
                }
              }}
              onOpenMentorRequest={() => {
                alert('Faculty mentor allocation request opened.');
              }}
            />
          )}
        </main>
      </div>

      {/* Modals & Dialogs */}
      <NewProjectModal
        isOpen={isNewProjectOpen}
        onClose={() => setIsNewProjectOpen(false)}
        onAddProject={handleAddProject}
      />

      <ProjectDetailModal
        project={selectedProjectForDetail}
        isOpen={!!selectedProjectForDetail}
        onClose={() => setSelectedProjectForDetail(null)}
        onApprove={handleApproveProject}
      />

      <ManageTasksModal
        isOpen={isManageTasksOpen}
        onClose={() => setIsManageTasksOpen(false)}
        tasks={tasks}
        onToggleTask={handleToggleTask}
        onAddTask={handleAddTask}
        onDeleteTask={handleDeleteTask}
      />

      <RoleSwitcherModal
        isOpen={isRoleSwitcherOpen}
        onClose={() => setIsRoleSwitcherOpen(false)}
        currentRole={userRole}
        onSelectRole={handleSelectRole}
      />

      <ExportReportModal
        isOpen={isExportReportOpen}
        onClose={() => setIsExportReportOpen(false)}
        projects={projects}
        departmentMetrics={DEPARTMENT_METRICS}
      />

      <AuditLogsModal
        isOpen={isAuditLogsOpen}
        onClose={() => setIsAuditLogsOpen(false)}
        alerts={alerts}
      />

      <HelpCenterModal
        isOpen={isHelpCenterOpen}
        onClose={() => setIsHelpCenterOpen(false)}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        userRole={userRole}
        setUserRole={handleSelectRole}
        theme={theme}
        setTheme={setTheme}
      />
    </div>
  );
}
