export type UserRole = 'admin' | 'faculty' | 'student';

export type ThemeMode = 'light' | 'dark';

export type NavView = 'overview' | 'queue' | 'projects' | 'tracker';

export type ProjectPhase = 'Proposal' | 'Literature Review' | 'Mid-term' | 'Data Collection' | 'Implementation' | 'Final';

export type ProjectStatus = 'Approved' | 'Pending Review' | 'Revision Required' | 'Draft';

export interface RubricEvaluation {
  technicalDepth: number; // 0-10
  innovation: number; // 0-10
  methodology: number; // 0-10
  feasibility: number; // 0-10
  notes: string;
  lastUpdated?: string;
  isSubmitted?: boolean;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  abstract: string;
  studentLeader: {
    name: string;
    initials: string;
    avatar?: string;
    email: string;
    department: string;
    semester: string;
  };
  department: 'Computer Science (CSE)' | 'Information Tech (IT)' | 'Electronics (ECE)' | 'Mechanical (ME)';
  phase: ProjectPhase;
  phaseNumber: number; // 1 to 6
  status: ProjectStatus;
  stars: number; // 0 to 6
  tags: { label: string; color?: string }[];
  evaluation?: RubricEvaluation;
  commitsCount: number;
  papersCitedCount: number;
  repoUrl?: string;
  createdAt: string;
  updatedAt: string;
  mentor?: string;
}

export interface TaskItem {
  id: string;
  title: string;
  completed: boolean;
  dueDate: string;
  projectId: string;
}

export interface SystemAlert {
  id: string;
  type: 'error' | 'warning' | 'info';
  message: string;
  timeAgo: string;
  read: boolean;
  timestamp: number;
}

export interface DepartmentMetric {
  name: string;
  code: string;
  projectsCount: number;
  percentage: number;
  colorClass: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  rollNumber: string;
  email: string;
  department: string;
  currentProject: string;
  phase: ProjectPhase;
  progress: number;
  gpa: number;
  mentor: string;
  avatar: string;
  status: 'On Track' | 'Attention Needed' | 'Review Pending';
}
