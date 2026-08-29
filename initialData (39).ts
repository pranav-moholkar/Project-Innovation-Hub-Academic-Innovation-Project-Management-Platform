import { ProjectItem, SystemAlert, DepartmentMetric, TaskItem, StudentProfile } from '../types';

export const INSTITUTION_LOGO = "https://lh3.googleusercontent.com/aida-public/AB6AXuAQWAAjxjtBzqPFb8ZVpup1zoYAgVd8qnu3xX-x1kGVGrHsqBBKEnSJTa63S8uRB-SbYOSSB5aQG5W-9dh15fYJkmwI4P4kHobeCP_5KrVIR6Xc0FPHVrNtfFdXy52JWoCoNf5xHh0hWB4isFKyVv5HDKRsY9iKVB75aVVW31XAUJiaVhHmjXH5mM86KwOPwomizACVhlNcBeK-9quypGPtEmBU0chQ8lxRoF2EG_FYjsA5DZDW53La_Q";

export const USER_AVATARS = {
  admin: "https://lh3.googleusercontent.com/aida-public/AB6AXuDC5RjMcRb7eriZs0IWMs4St5rv0hE0lOrN1oIsbvzu9Vmx5Boxmxy9mzQI-rBSwIgIadwZg3330jQGZqg2KthWeUklozL_kJX7OcLuE2qtT_S1_LvdZRiIXXkcAmjd0cb3K_dhIbq4Vr23tT_CI7UZDAQYhmLb366ltEkS87gNnl6WLvV_o9C-KDdOs-_Zq9XrR5jM0L45U6DnZG4AnD2hUNSBaD8Ahl6M0HK6_jf4rycCM0FgM8yeUA",
  faculty: "https://lh3.googleusercontent.com/aida-public/AB6AXuCkxIU_dxobsbtCJ6BKm5Sog74DGRvcWegV_e_BcFPLhFs3KLoTUI6prQYBN_RFB_ioobrOt-ioqyUVA4xn_OdhjvB7Rlwa8thvxm-qvKjOaezDxEN3zAgGtlaQO4ZyhsRMGcmv1PBBGUZbPYc14zlBpwsLaA0U8OXX-04w0MCwpqevdYJfZtD9npxUNu3O9XMo0Z1aZwQgCHZhLIDQom2ee8X-oHOZQbri_J7MYmg7hWgw7KhOhVtitA",
  student: "https://lh3.googleusercontent.com/aida-public/AB6AXuBimrET0dX0nYIzkfbsguhxe2Yat9vP6OFlc-RfswlKZ8vDVIzpQhNjD20ty-yQX5fF9kkRPVPue8gpNHn_f1hdQGy-ktYpZGbru2Gh1wqcAA5UsBe3fbAO8XhPlj5VvUoVunINJbdbsQ59JNVYSACGDP_vmdwPwoWg-rZpQrW5XY6Efdzpb5iC3zUocjWRLXegWDf8YvyPPZt9OEWDHrqrSGgoKtiKSWlAsgk6BWgjzzJlq5H6bBAP0g"
};

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: "proj-1",
    code: "CSE_2026_001",
    title: "Machine Learning in Distributed Sensor Networks for Predictive Maintenance",
    abstract: "Investigating distributed edge machine learning algorithms for real-time anomaly detection and equipment lifetime forecasting in industrial IoT networks.",
    studentLeader: {
      name: "Jane Doe",
      initials: "JD",
      email: "jane.doe@univ.edu",
      department: "Computer Science (CSE)",
      semester: "Sem 7"
    },
    department: "Computer Science (CSE)",
    phase: "Proposal",
    phaseNumber: 1,
    status: "Approved",
    stars: 4,
    tags: [
      { label: "ML", color: "bg-purple-600" },
      { label: "IoT", color: "bg-amber-600" },
      { label: "Robotics" }
    ],
    evaluation: {
      technicalDepth: 8,
      innovation: 7,
      methodology: 9,
      feasibility: 6,
      notes: "Clear formulation and solid theoretical foundation. Need further detail on bandwidth constraints during sensor failure modes.",
      isSubmitted: true,
      lastUpdated: "2026-08-20"
    },
    commitsCount: 38,
    papersCitedCount: 16,
    mentor: "Dr. Robert Sterling",
    createdAt: "2026-07-15",
    updatedAt: "2026-08-22"
  },
  {
    id: "proj-2",
    code: "EE_2025_042",
    title: "High-Efficiency Organic Photovoltaic Cells",
    abstract: "Developing novel non-fullerene acceptor thin-film materials to optimize photon harvesting efficiency under diffuse indoor and ambient light.",
    studentLeader: {
      name: "Alex Smith",
      initials: "AS",
      email: "alex.smith@univ.edu",
      department: "Electronics (ECE)",
      semester: "Sem 6"
    },
    department: "Electronics (ECE)",
    phase: "Mid-term",
    phaseNumber: 3,
    status: "Pending Review",
    stars: 2,
    tags: [
      { label: "CleanTech", color: "bg-emerald-600" },
      { label: "Materials" }
    ],
    evaluation: {
      technicalDepth: 7,
      innovation: 8,
      methodology: 6,
      feasibility: 7,
      notes: "Initial lab measurements are promising. Ensure rigorous calibration across thermal cycles.",
      isSubmitted: false
    },
    commitsCount: 19,
    papersCitedCount: 14,
    mentor: "Prof. Ananya Roy",
    createdAt: "2026-05-10",
    updatedAt: "2026-08-24"
  },
  {
    id: "proj-3",
    code: "CSE_2025_118",
    title: "Blockchain Consensus Mechanisms for IoT Security",
    abstract: "Evaluating proof-of-authority lightweight consensus algorithms designed specifically for resource-constrained embedded microcontrollers.",
    studentLeader: {
      name: "Raj Kumar",
      initials: "RK",
      email: "raj.kumar@univ.edu",
      department: "Computer Science (CSE)",
      semester: "Sem 8"
    },
    department: "Computer Science (CSE)",
    phase: "Final",
    phaseNumber: 6,
    status: "Pending Review",
    stars: 5,
    tags: [
      { label: "Blockchain", color: "bg-blue-600" },
      { label: "Cybersecurity" },
      { label: "IoT", color: "bg-amber-600" }
    ],
    evaluation: {
      technicalDepth: 9,
      innovation: 8,
      methodology: 9,
      feasibility: 9,
      notes: "Comprehensive benchmarking against Sybil attacks. Excellent benchmark results.",
      isSubmitted: true
    },
    commitsCount: 52,
    papersCitedCount: 28,
    mentor: "Dr. Elena Vance",
    createdAt: "2026-03-01",
    updatedAt: "2026-08-25"
  },
  {
    id: "proj-4",
    code: "ME_2026_005",
    title: "Design Optimization of Micro-Fluidic Pumps",
    abstract: "Computational fluid dynamic simulation and topological optimization of piezo-actuated micro-pumps for lab-on-a-chip bio-diagnostic systems.",
    studentLeader: {
      name: "Emily Chen",
      initials: "EC",
      email: "emily.chen@univ.edu",
      department: "Mechanical (ME)",
      semester: "Sem 5"
    },
    department: "Mechanical (ME)",
    phase: "Proposal",
    phaseNumber: 1,
    status: "Approved",
    stars: 3,
    tags: [
      { label: "Fluidics", color: "bg-cyan-600" },
      { label: "BioTech" },
      { label: "CAD" }
    ],
    evaluation: {
      technicalDepth: 7,
      innovation: 6,
      methodology: 8,
      feasibility: 8,
      notes: "Solid mathematical framing. Prototype fabrication timeline should be verified with university workshop.",
      isSubmitted: true
    },
    commitsCount: 14,
    papersCitedCount: 9,
    mentor: "Dr. David Miller",
    createdAt: "2026-08-01",
    updatedAt: "2026-08-24"
  },
  {
    id: "proj-5",
    code: "CSE_2026_089",
    title: "Autonomous Drone Swarm Navigation",
    abstract: "Researching collision avoidance algorithms using decentralized reinforcement learning for micro-drone swarms in confined spaces.",
    studentLeader: {
      name: "Jane Doe",
      initials: "JD",
      email: "jane.doe@univ.edu",
      department: "Computer Science (CSE)",
      semester: "Sem 7"
    },
    department: "Computer Science (CSE)",
    phase: "Data Collection",
    phaseNumber: 4,
    status: "Approved",
    stars: 4,
    tags: [
      { label: "ML", color: "bg-purple-600" },
      { label: "IoT", color: "bg-amber-600" },
      { label: "Robotics" }
    ],
    evaluation: {
      technicalDepth: 9,
      innovation: 8,
      methodology: 8,
      feasibility: 7,
      notes: "Very strong progress. Wind-tunnel testing results aligned with multi-agent simulation predictions.",
      isSubmitted: true
    },
    commitsCount: 24,
    papersCitedCount: 12,
    mentor: "Dr. Robert Sterling",
    createdAt: "2026-04-12",
    updatedAt: "2026-08-24"
  },
  {
    id: "proj-6",
    code: "IT_2026_031",
    title: "Predictive Maintenance in HVAC",
    abstract: "Developing a time-series forecasting model to predict HVAC component failure using historical sensor data from campus buildings.",
    studentLeader: {
      name: "Jane Doe",
      initials: "JD",
      email: "jane.doe@univ.edu",
      department: "Information Tech (IT)",
      semester: "Sem 7"
    },
    department: "Information Tech (IT)",
    phase: "Literature Review",
    phaseNumber: 2,
    status: "Pending Review",
    stars: 2,
    tags: [
      { label: "Data Science", color: "bg-purple-600" },
      { label: "Infrastructure" }
    ],
    evaluation: {
      technicalDepth: 6,
      innovation: 6,
      methodology: 7,
      feasibility: 8,
      notes: "Need access to Facilities Management historical sensor logs for 2024-2025.",
      isSubmitted: false
    },
    commitsCount: 16,
    papersCitedCount: 8,
    mentor: "Prof. Kenneth Moore",
    createdAt: "2026-06-18",
    updatedAt: "2026-08-21"
  }
];

export const INITIAL_ALERTS: SystemAlert[] = [
  {
    id: "alert-1",
    type: "error",
    message: "Server load exceeding 90% during batch processing.",
    timeAgo: "10 mins ago",
    read: false,
    timestamp: Date.now() - 10 * 60 * 1000
  },
  {
    id: "alert-2",
    type: "warning",
    message: "5 submissions pending mandatory review for > 7 days.",
    timeAgo: "1 hr ago",
    read: false,
    timestamp: Date.now() - 60 * 60 * 1000
  },
  {
    id: "alert-3",
    type: "info",
    message: "System backup completed successfully.",
    timeAgo: "4 hrs ago",
    read: true,
    timestamp: Date.now() - 4 * 60 * 60 * 1000
  },
  {
    id: "alert-4",
    type: "info",
    message: "Semester rubric weights synchronized for Fall 2026 cycle.",
    timeAgo: "1 day ago",
    read: true,
    timestamp: Date.now() - 24 * 60 * 60 * 1000
  }
];

export const DEPARTMENT_METRICS: DepartmentMetric[] = [
  {
    name: "Computer Science (CSE)",
    code: "CSE",
    projectsCount: 320,
    percentage: 45,
    colorClass: "bg-[#004ac6]"
  },
  {
    name: "Information Tech (IT)",
    code: "IT",
    projectsCount: 210,
    percentage: 30,
    colorClass: "bg-[#2563eb]"
  },
  {
    name: "Electronics (ECE)",
    code: "ECE",
    projectsCount: 145,
    percentage: 20,
    colorClass: "bg-[#3755c3]"
  },
  {
    name: "Mechanical (ME)",
    code: "ME",
    projectsCount: 85,
    percentage: 12,
    colorClass: "bg-[#737686]"
  }
];

export const INITIAL_TASKS: TaskItem[] = [
  {
    id: "task-1",
    title: "Complete test flights in wind tunnel.",
    completed: true,
    dueDate: "2026-09-02",
    projectId: "proj-5"
  },
  {
    id: "task-2",
    title: "Compile sensory data logs.",
    completed: false,
    dueDate: "2026-09-05",
    projectId: "proj-5"
  },
  {
    id: "task-3",
    title: "Draft preliminary findings chapter.",
    completed: false,
    dueDate: "2026-09-08",
    projectId: "proj-5"
  }
];

export const INITIAL_STUDENTS: StudentProfile[] = [
  {
    id: "stu-1",
    name: "Jane Doe",
    rollNumber: "2023-CS-041",
    email: "jane.doe@univ.edu",
    department: "Computer Science (CSE)",
    currentProject: "Autonomous Drone Swarm Navigation",
    phase: "Data Collection",
    progress: 66,
    gpa: 3.92,
    mentor: "Dr. Robert Sterling",
    avatar: USER_AVATARS.student,
    status: "On Track"
  },
  {
    id: "stu-2",
    name: "Alex Smith",
    rollNumber: "2023-EC-109",
    email: "alex.smith@univ.edu",
    department: "Electronics (ECE)",
    currentProject: "High-Efficiency Organic Photovoltaic Cells",
    phase: "Mid-term",
    progress: 50,
    gpa: 3.75,
    mentor: "Prof. Ananya Roy",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    status: "Review Pending"
  },
  {
    id: "stu-3",
    name: "Raj Kumar",
    rollNumber: "2022-CS-002",
    email: "raj.kumar@univ.edu",
    department: "Computer Science (CSE)",
    currentProject: "Blockchain Consensus Mechanisms for IoT Security",
    phase: "Final",
    progress: 95,
    gpa: 3.88,
    mentor: "Dr. Elena Vance",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    status: "On Track"
  },
  {
    id: "stu-4",
    name: "Emily Chen",
    rollNumber: "2024-ME-018",
    email: "emily.chen@univ.edu",
    department: "Mechanical (ME)",
    currentProject: "Design Optimization of Micro-Fluidic Pumps",
    phase: "Proposal",
    progress: 25,
    gpa: 3.68,
    mentor: "Dr. David Miller",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    status: "On Track"
  },
  {
    id: "stu-5",
    name: "Marcus Aurelius Vance",
    rollNumber: "2023-IT-077",
    email: "m.vance@univ.edu",
    department: "Information Tech (IT)",
    currentProject: "Predictive Maintenance in HVAC",
    phase: "Literature Review",
    progress: 33,
    gpa: 3.42,
    mentor: "Prof. Kenneth Moore",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    status: "Attention Needed"
  }
];
