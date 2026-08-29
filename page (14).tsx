'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Edit, Download, Share2, Users, BookOpen, Target, TrendingUp, Clock, AlertTriangle, FileText, FlaskConical, Hammer, Award, Building2, Lightbulb, Shield } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils/cn';

const tabs = [
  { id: 'overview', label: 'Overview', icon: BookOpen },
  { id: 'team', label: 'Team', icon: Users },
  { id: 'problem', label: 'Problem', icon: Target },
  { id: 'requirements', label: 'Requirements', icon: FileText },
  { id: 'plan', label: 'Plan', icon: Lightbulb },
  { id: 'timeline', label: 'Timeline', icon: Clock },
  { id: 'budget', label: 'Budget', icon: Award },
  { id: 'technology', label: 'Technology', icon: TrendingUp },
  { id: 'prototype', label: 'Prototype', icon: Hammer },
  { id: 'evaluation', label: 'Evaluation', icon: Shield },
  { id: 'impact', label: 'Impact', icon: Award },
  { id: 'documents', label: 'Documents', icon: FileText },
  { id: 'research', label: 'Research', icon: FlaskConical },
  { id: 'ipr', label: 'IPR', icon: Lightbulb },
  { id: 'industry', label: 'Industry', icon: Building2 },
  { id: 'activity', label: 'Activity', icon: AlertTriangle },
];

const mockProject = {
  id: '1',
  title: 'Smart Irrigation System',
  code: 'PIH-2024-001',
  status: 'DEVELOPMENT',
  trl: 4,
  innovationScore: 82,
  progress: 65,
  department: 'Computer Science',
  academicYear: '2024-25',
  projectType: 'Innovation',
  domain: 'IoT, Agriculture',
  problemStatement: 'Traditional irrigation methods waste water and don\'t account for real-time soil conditions...',
  proposedSolution: 'An IoT-based smart irrigation system using soil moisture sensors...',
  expectedOutcome: 'Automated irrigation system reducing water usage by 40%',
  technologies: ['IoT', 'Arduino', 'Sensors', 'Cloud'],
  team: [
    { name: 'John Doe', role: 'TEAM_LEADER', email: 'john@student.edu' },
    { name: 'Jane Smith', role: 'MEMBER', email: 'jane@student.edu' },
    { name: 'Bob Wilson', role: 'MEMBER', email: 'bob@student.edu' },
  ],
  guides: [
    { name: 'Dr. Alice Brown', type: 'ACADEMIC', expertise: 'IoT Systems' },
    { name: 'Mr. Tech Corp', type: 'INDUSTRY', expertise: 'Agriculture Tech' },
  ],
};

export default function ProjectDetailPage() {
  const params = useParams();
  const projectId = params.id as string;
  const [project, setProject] = useState(mockProject);
  const [activeTab, setActiveTab] = useState('overview');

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

  const renderTabContent = (tabId: string) => {
    switch (tabId) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-3">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl">
                      <TrendingUp className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Innovation Score</p>
                      <p className="text-3xl font-bold">{project.innovationScore}/100</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-teal-100 dark:bg-teal-900/30 rounded-xl">
                      <Target className="h-6 w-6 text-teal-600 dark:text-teal-400" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Current TRL</p>
                      <p className="text-3xl font-bold">TRL {project.trl}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-amber-100 dark:bg-amber-900/30 rounded-xl">
                      <Clock className="h-6 w-6 text-amber-600 dark:text-amber-400" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Progress</p>
                      <p className="text-3xl font-bold">{project.progress}%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Problem Statement</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 dark:text-gray-300">{project.problemStatement}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Proposed Solution</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 dark:text-gray-300">{project.proposedSolution}</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Technologies</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech: string) => (
                    <Badge key={tech} variant="secondary">{tech}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );
      case 'team':
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Team Members</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {project.team.map((member, i) => (
                    <div key={i} className="flex items-center justify-between p-3 border rounded-lg dark:border-gray-700">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center font-medium">
                          {member.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium">{member.name}</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{member.email}</p>
                        </div>
                      </div>
                      <Badge variant="secondary">{member.role.replace(/_/g, ' ')}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Guides</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {project.guides.map((guide, i) => (
                    <div key={i} className="flex items-center justify-between p-3 border rounded-lg dark:border-gray-700">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center font-medium">
                          {guide.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium">{guide.name}</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{guide.expertise}</p>
                        </div>
                      </div>
                      <Badge variant={guide.type === 'ACADEMIC' ? 'default' : 'secondary'}>{guide.type}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );
      default:
        return (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-gray-500 dark:text-gray-400">{tabs.find(t => t.id === tabId)?.label} content coming soon...</p>
            </CardContent>
          </Card>
        );
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link href="/projects" className="flex items-center gap-2 text-gray-500 hover:text-gray-900 dark:hover:text-white">
          <ArrowLeft className="h-4 w-4" />
          Back
        </Link>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Share2 className="mr-2 h-4 w-4" />
            Share
          </Button>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link href={`/projects/${projectId}/edit`}>
              <Edit className="mr-2 h-4 w-4" />
              Edit
            </Link>
          </Button>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-xs text-gray-500 dark:text-gray-400 font-mono">{project.code}</span>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white truncate">{project.title}</h1>
            <Badge variant={getStatusBadge(project.status)}>{project.status.replace(/_/g, ' ')}</Badge>
            <Badge variant="secondary">TRL {project.trl}</Badge>
            <Badge variant="secondary">Score: {project.innovationScore}</Badge>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {project.department} • {project.projectType} • {project.academicYear}
          </p>
        </div>
        <div className="h-16 w-16 rounded-full bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center">
          <span className="text-2xl font-bold text-teal-600 dark:text-teal-400">{project.progress}%</span>
        </div>
      </div>

      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-teal-500 transition-all"
          style={{ width: `${project.progress}%` }}
        />
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 md:grid-cols-8 lg:grid-cols-16">
          {tabs.map((tab) => (
            <TabsTrigger key={tab.id} value={tab.id} className="gap-1">
              <tab.icon className="h-4 w-4" />
              <span className="hidden sm:inline">{tab.label}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        {tabs.map((tab) => (
          <TabsContent key={tab.id} value={tab.id} className="pt-4">
            {renderTabContent(tab.id)}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}