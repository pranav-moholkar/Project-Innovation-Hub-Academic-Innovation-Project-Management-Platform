'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, Filter, BookOpen, Award, Lightbulb, Target, Factory, Users, TrendingUp, Globe } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

const mockProjects = [
  { id: '1', code: 'PIH-2024-001', title: 'Smart Irrigation System', status: 'DEVELOPMENT', type: 'Innovation', department: 'Computer Science', trl: 4, score: 82, sdgs: [2, 6, 13], tags: ['IoT', 'Agriculture'], hasPatent: false, hasPublication: true, team: 4 },
  { id: '2', code: 'PIH-2024-002', title: 'AI-Powered Health Monitor', status: 'PROTOTYPE', type: 'Research', department: 'Electronics', trl: 6, score: 91, sdgs: [3, 9], tags: ['AI', 'Healthcare'], hasPatent: true, hasPublication: true, team: 3 },
  { id: '3', code: 'PIH-2024-003', title: 'Solar Water Purifier', status: 'TESTING', type: 'Social Impact', department: 'Mechanical', trl: 7, score: 78, sdgs: [6, 7], tags: ['Solar', 'Water'], hasPatent: true, hasPublication: false, team: 5 },
  { id: '4', code: 'PIH-2024-004', title: 'Blockchain Supply Chain', status: 'APPROVED', type: 'Industry', department: 'Computer Science', trl: 3, score: 75, sdgs: [9, 12], tags: ['Blockchain', 'Supply Chain'], hasPatent: false, hasPublication: true, team: 4 },
  { id: '5', code: 'PIH-2024-005', title: 'Drone Delivery System', status: 'PLANNING', type: 'Startup', department: 'Aerospace', trl: 2, score: 68, sdgs: [9, 11], tags: ['Drones', 'Logistics'], hasPatent: false, hasPublication: false, team: 3 },
];

const departments = ['All', 'Computer Science', 'Electronics', 'Mechanical', 'Civil', 'Aerospace'];
const types = ['All', 'Capstone', 'Research', 'Innovation', 'Industry', 'Startup', 'Social Impact'];
const trlLevels = ['All', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
const sdgs = ['All', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17'];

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
    <Card className="hover:shadow-md transition-shadow h-full">
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-4 mb-3">
          <span className="text-xs text-gray-500 dark:text-gray-400 font-mono">{project.code}</span>
          <Badge variant={getStatusVariant(project.status)} className="text-xs">
            {project.status.replace(/_/g, ' ')}
          </Badge>
        </div>
        <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">{project.title}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-3 line-clamp-2">{project.department} • {project.type}</p>
        
        <div className="flex items-center gap-3 text-sm mb-3">
          <span className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
            <Target className="h-3 w-3" />
            TRL {project.trl}
          </span>
          <span className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
            <TrendingUp className="h-3 w-3" />
            {project.score}
          </span>
        </div>

        <div className="flex flex-wrap gap-1 mb-3">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
          ))}
        </div>

        <div className="flex flex-wrap gap-1 mb-3">
          {project.sdgs.map((sdg) => (
            <Badge key={sdg} variant="outline" className="text-xs">SDG {sdg}</Badge>
          ))}
        </div>

        <div className="flex items-center gap-4 pt-3 border-t dark:border-gray-700">
          {(project.hasPatent || project.hasPublication) && (
            <div className="flex items-center gap-1">
              {project.hasPatent && <span title="Has Patent"><Award className="h-3 w-3 text-amber-500" /></span>}
              {project.hasPublication && <span title="Has Publication"><Globe className="h-3 w-3 text-blue-500" /></span>}
            </div>
          )}
          <Button variant="ghost" size="sm" className="ml-auto">View Details</Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default function RepositoryPage() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [deptFilter, setDeptFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [trlFilter, setTrlFilter] = useState('All');
  const [sdgFilter, setSdgFilter] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  const tabs = ['all', 'my-projects', 'department', 'recent', 'high-score', 'patents', 'publications', 'startups'];

  const filteredProjects = mockProjects.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.code.toLowerCase().includes(search.toLowerCase());
    const matchesDept = deptFilter === 'All' || p.department === deptFilter;
    const matchesType = typeFilter === 'All' || p.type === typeFilter;
    const matchesTrl = trlFilter === 'All' || p.trl === parseInt(trlFilter);
    const matchesSdg = sdgFilter === 'All' || p.sdgs.includes(parseInt(sdgFilter));
    return matchesSearch && matchesDept && matchesType && matchesTrl && matchesSdg;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Project Repository</h1>
          <p className="text-gray-500 dark:text-gray-400">Explore and discover projects across the institution</p>
        </div>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Search projects, technologies, keywords..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline" onClick={() => setShowFilters(!showFilters)}>
              <Filter className="mr-2 h-4 w-4" />
              Filters
            </Button>
          </div>

          {showFilters && (
            <div className="mt-4 flex flex-wrap gap-4">
              <Select value={deptFilter} onValueChange={setDeptFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Department" />
                </SelectTrigger>
                <SelectContent>
                  {departments.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                </SelectContent>
              </Select>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  {types.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                </SelectContent>
              </Select>
              <Select value={trlFilter} onValueChange={setTrlFilter}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="TRL" />
                </SelectTrigger>
                <SelectContent>
                  {trlLevels.map((t) => <SelectItem key={t} value={t}>TRL {t}</SelectItem>)}
                </SelectContent>
              </Select>
              <Select value={sdgFilter} onValueChange={setSdgFilter}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="SDG" />
                </SelectTrigger>
                <SelectContent>
                  {sdgs.map((s) => <SelectItem key={s} value={s}>{s === 'All' ? 'All SDGs' : `SDG ${s}`}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          )}
        </CardContent>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 md:grid-cols-8">
          {tabs.map((tab) => (
            <TabsTrigger key={tab} value={tab}>{tab.replace('-', ' ')}</TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="all" className="pt-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
            {filteredProjects.length === 0 && (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-500 dark:text-gray-400">No projects found matching your criteria.</p>
              </div>
            )}
          </div>
        </TabsContent>

        {tabs.slice(1).map((tab) => (
          <TabsContent key={tab} value={tab} className="pt-4">
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-gray-500 dark:text-gray-400">{tab.replace('-', ' ')} view coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}