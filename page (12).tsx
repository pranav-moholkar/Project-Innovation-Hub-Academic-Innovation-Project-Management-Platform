'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, Search, Filter, ChevronDown, ChevronUp, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils/cn';

const projectTypes = ['Capstone', 'Research', 'Innovation', 'Industry', 'Startup', 'Social Impact'];
const projectStatuses = ['DRAFT', 'SUBMITTED', 'UNDER_REVIEW', 'APPROVED', 'PLANNING', 'DEVELOPMENT', 'MILESTONE_REVIEW', 'PROTOTYPE', 'TESTING', 'FINAL_EVALUATION', 'REPORTING', 'ORIGINALITY_CHECK', 'RESEARCH', 'IPR', 'PUBLICATION', 'INDUSTRY_VALIDATION', 'COMMERCIALIZATION', 'NATIONAL_IMPACT'];

const mockProjects = [
  { id: '1', code: 'PIH-2024-001', title: 'Smart Irrigation System', status: 'DEVELOPMENT', type: 'Innovation', department: 'Computer Science', trl: 4, score: 82, team: 4, updatedAt: '2024-01-15' },
  { id: '2', code: 'PIH-2024-002', title: 'AI-Powered Health Monitor', status: 'PROTOTYPE', type: 'Research', department: 'Electronics', trl: 6, score: 91, team: 3, updatedAt: '2024-01-10' },
  { id: '3', code: 'PIH-2024-003', title: 'Solar Water Purifier', status: 'TESTING', type: 'Social Impact', department: 'Mechanical', trl: 7, score: 78, team: 5, updatedAt: '2024-01-08' },
  { id: '4', code: 'PIH-2024-004', title: 'Blockchain Supply Chain', status: 'APPROVED', type: 'Industry', department: 'Computer Science', trl: 3, score: 75, team: 4, updatedAt: '2024-01-05' },
  { id: '5', code: 'PIH-2024-005', title: 'Drone Delivery System', status: 'PLANNING', type: 'Startup', department: 'Aerospace', trl: 2, score: 68, team: 3, updatedAt: '2024-01-03' },
];

function ProjectCard({ project }: { project: typeof mockProjects[0] }) {
  const getStatusVariant = (status: string) => {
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
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="text-xs text-gray-500 dark:text-gray-400 font-mono">{project.code}</span>
              <h3 className="font-semibold text-gray-900 dark:text-white truncate">{project.title}</h3>
              <Badge variant={getStatusVariant(project.status)} className="text-xs">
                {project.status.replace(/_/g, ' ')}
              </Badge>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{project.department} • {project.type}</p>
            <div className="flex items-center gap-4 text-sm">
              <span className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
                <span className="font-medium">TRL {project.trl}</span>
              </span>
              <span className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
                <span className="font-medium">Score: {project.score}</span>
              </span>
              <span className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
                <span className="font-medium">Team: {project.team}</span>
              </span>
            </div>
          </div>
          <Button asChild variant="ghost" size="icon">
            <Link href={`/projects/${project.id}`}>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default function ProjectsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [sortBy, setSortBy] = useState('updatedAt');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const filteredProjects = mockProjects
    .filter((p) => {
      const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.code.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
      const matchesType = typeFilter === 'all' || p.type === typeFilter;
      return matchesSearch && matchesStatus && matchesType;
    })
    .sort((a, b) => {
      const aVal = a[sortBy as keyof typeof a];
      const bVal = b[sortBy as keyof typeof b];
      if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Projects</h1>
          <p className="text-gray-500 dark:text-gray-400">Manage and track all your projects</p>
        </div>
        <Button asChild>
          <Link href="/projects/new">
            <Plus className="mr-2 h-4 w-4" />
            New Project
          </Link>
        </Button>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Search projects..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="All Statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                {projectStatuses.map((s) => (
                  <SelectItem key={s} value={s}>{s.replace(/_/g, ' ')}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {projectTypes.map((t) => (
                  <SelectItem key={t} value={t}>{t}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="updatedAt">Last Updated</SelectItem>
                <SelectItem value="title">Title</SelectItem>
                <SelectItem value="score">Innovation Score</SelectItem>
                <SelectItem value="trl">TRL</SelectItem>
                <SelectItem value="status">Status</SelectItem>
              </SelectContent>
            </Select>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              aria-label={sortOrder === 'asc' ? 'Sort descending' : 'Sort ascending'}
            >
              {sortOrder === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
        {filteredProjects.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-gray-500 dark:text-gray-400">No projects found matching your criteria.</p>
              <Button asChild className="mt-4">
                <Link href="/projects/new">Create your first project</Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}