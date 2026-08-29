'use client';

import { useSession } from '@/lib/auth/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  FolderKanban,
  Users,
  Award,
  TrendingUp,
  Clock,
  AlertTriangle,
  Lightbulb,
  FlaskConical,
  Hammer,
  Target,
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils/cn';

const stats = [
  { name: 'My Projects', value: '12', change: '+2', icon: FolderKanban, color: 'bg-blue-500', href: '/projects' },
  { name: 'Active Milestones', value: '8', change: '3 due soon', icon: Clock, color: 'bg-amber-500', href: '/milestones' },
  { name: 'Innovation Score', value: '87%', change: '+5%', icon: TrendingUp, color: 'bg-teal-500', href: '/analytics' },
  { name: 'Pending Reviews', value: '3', change: 'Action needed', icon: AlertTriangle, color: 'bg-red-500', href: '/reviews' },
];

const quickActions = [
  { name: 'New Project', href: '/projects/new', icon: Lightbulb, variant: 'default' as const },
  { name: 'Join Challenge', href: '/challenges', icon: Target, variant: 'outline' as const },
  { name: 'Submit Prototype', href: '/prototype/new', icon: Hammer, variant: 'outline' as const },
  { name: 'Write Paper', href: '/research/new', icon: FlaskConical, variant: 'outline' as const },
];

const recentProjects = [
  {
    id: '1',
    title: 'Smart Irrigation System',
    status: 'DEVELOPMENT',
    trl: 4,
    innovationScore: 82,
    department: 'Computer Science',
    progress: 65,
  },
  {
    id: '2',
    title: 'AI-Powered Health Monitor',
    status: 'PROTOTYPE',
    trl: 6,
    innovationScore: 91,
    department: 'Electronics',
    progress: 80,
  },
  {
    id: '3',
    title: 'Solar Water Purifier',
    status: 'TESTING',
    trl: 7,
    innovationScore: 78,
    department: 'Mechanical',
    progress: 45,
  },
];

const upcomingMilestones = [
  { id: '1', title: 'Literature Review Complete', project: 'Smart Irrigation System', dueDate: '2024-02-15', status: 'PENDING' },
  { id: '2', title: 'Prototype Design Review', project: 'AI-Powered Health Monitor', dueDate: '2024-02-20', status: 'IN_PROGRESS' },
  { id: '3', title: 'Budget Approval', project: 'Solar Water Purifier', dueDate: '2024-02-10', status: 'OVERDUE' },
];

function StatCard({ stat }: { stat: typeof stats[0] }) {
  const Icon = stat.icon;
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.name}</p>
            <p className="text-3xl font-bold mt-1">{stat.value}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{stat.change}</p>
          </div>
          <div className={cn('p-3 rounded-xl', stat.color)}>
            <Icon className="h-6 w-6 text-white" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ProjectCard({ project }: { project: typeof recentProjects[0] }) {
  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'default' | 'secondary' | 'destructive' | 'success' | 'warning' | 'info'> = {
      DRAFT: 'secondary',
      SUBMITTED: 'info',
      UNDER_REVIEW: 'warning',
      APPROVED: 'success',
      PLANNING: 'info',
      DEVELOPMENT: 'default',
      MILESTONE_REVIEW: 'warning',
      PROTOTYPE: 'default',
      TESTING: 'info',
      FINAL_EVALUATION: 'warning',
      REPORTING: 'secondary',
      ORIGINALITY_CHECK: 'info',
      RESEARCH: 'default',
      IPR: 'secondary',
      PUBLICATION: 'success',
      INDUSTRY_VALIDATION: 'info',
      COMMERCIALIZATION: 'success',
      NATIONAL_IMPACT: 'success',
    };
    return variants[status] || 'default';
  };

  return (
    <Link href={`/projects/${project.id}`} className="block">
      <Card className="hover:shadow-md transition-shadow cursor-pointer">
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold text-gray-900 dark:text-white truncate">{project.title}</h3>
                <Badge variant={getStatusBadge(project.status)} className="text-xs">
                  {project.status.replace(/_/g, ' ')}
                </Badge>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{project.department}</p>
              <div className="flex items-center gap-4 text-sm">
                <span className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
                  <span className="font-medium">TRL {project.trl}</span>
                </span>
                <span className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
                  <span className="font-medium">Score: {project.innovationScore}</span>
                </span>
              </div>
              <div className="mt-2 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-teal-500 transition-all"
                  style={{ width: `${project.progress}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{project.progress}% complete</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

function MilestoneCard({ milestone }: { milestone: typeof upcomingMilestones[0] }) {
  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'default' | 'secondary' | 'destructive' | 'success' | 'warning' | 'info'> = {
      PENDING: 'secondary',
      IN_PROGRESS: 'info',
      COMPLETED: 'success',
      OVERDUE: 'destructive',
    };
    return variants[status] || 'default';
  };

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h4 className="font-medium text-gray-900 dark:text-white">{milestone.title}</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{milestone.project}</p>
            <div className="flex items-center gap-3 mt-2">
              <span className="text-sm text-gray-500 dark:text-gray-400">Due: {milestone.dueDate}</span>
              <Badge variant={getStatusBadge(milestone.status)} className="text-xs">
                {milestone.status.replace(/_/g, ' ')}
              </Badge>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function DashboardPage() {
  const { user } = useSession();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Welcome back, {user?.name?.split(' ')[0] || 'Student'}!
          </h1>
          <p className="text-gray-500 dark:text-gray-400">Here's what's happening with your projects.</p>
        </div>
        <Button asChild>
          <Link href="/projects/new">New Project</Link>
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.name} stat={stat} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Projects</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Your latest project activity</p>
            </div>
            <Button asChild variant="ghost" size="sm">
              <Link href="/projects">View all</Link>
            </Button>
          </div>
          <div className="space-y-4">
            {recentProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Upcoming Milestones</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Deadlines and deliverables</p>
            </div>
            <Button asChild variant="ghost" size="sm">
              <Link href="/milestones">View all</Link>
            </Button>
          </div>
          <div className="space-y-4">
            {upcomingMilestones.map((milestone) => (
              <MilestoneCard key={milestone.id} milestone={milestone} />
            ))}
          </div>

          <div className="pt-4 border-t dark:border-gray-700">
            <h3 className="font-medium text-gray-900 dark:text-white mb-4">Quick Actions</h3>
            <div className="space-y-2">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <Button
                    key={action.name}
                    asChild
                    variant={action.variant}
                    className="w-full justify-start gap-3"
                  >
                    <Link href={action.href}>
                      <Icon className="h-4 w-4" />
                      {action.name}
                    </Link>
                  </Button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}