'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { ArrowLeft, Save, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils/cn';

const projectSchema = z.object({
  // Basic
  title: z.string().min(3, 'Title must be at least 3 characters'),
  projectCode: z.string().min(3, 'Project code is required'),
  departmentId: z.string().min(1, 'Department is required'),
  academicYear: z.string().min(1, 'Academic year is required'),
  projectType: z.string().min(1, 'Project type is required'),
  domain: z.string().min(1, 'Domain is required'),
  keywords: z.string().optional(),

  // Problem
  problemStatement: z.string().min(50, 'Problem statement must be at least 50 characters'),
  targetUsers: z.string().optional(),
  existingSolution: z.string().optional(),
  gap: z.string().optional(),
  constraints: z.string().optional(),

  // Solution
  proposedSolution: z.string().min(50, 'Proposed solution must be at least 50 characters'),
  expectedOutcome: z.string().min(20, 'Expected outcome must be at least 20 characters'),
  technologies: z.string().optional(),
  hardware: z.string().optional(),
  software: z.string().optional(),

  // People
  students: z.string().optional(),
  teamLeader: z.string().optional(),
  academicGuide: z.string().optional(),
  industryGuide: z.string().optional(),

  // Planning
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  budgetEstimate: z.string().optional(),
  milestones: z.string().optional(),

  // Impact
  sdgIds: z.string().optional(),
  trl: z.string().min(1, 'Current TRL is required'),
  targetTRL: z.string().min(1, 'Target TRL is required'),
  nationalPriorities: z.string().optional(),
  industryRelevance: z.string().optional(),
});

type ProjectForm = z.infer<typeof projectSchema>;

const departments = [
  { id: 'cs', name: 'Computer Science' },
  { id: 'ec', name: 'Electronics & Communication' },
  { id: 'me', name: 'Mechanical Engineering' },
  { id: 'ce', name: 'Civil Engineering' },
  { id: 'ee', name: 'Electrical Engineering' },
  { id: 'it', name: 'Information Technology' },
];

const projectTypes = ['Capstone', 'Research', 'Innovation', 'Industry', 'Startup', 'Social Impact'];
const academicYears = ['2023-24', '2024-25', '2025-26'];
const trlLevels = [
  { value: 'TRL_1', label: 'TRL 1 - Basic principles observed' },
  { value: 'TRL_2', label: 'TRL 2 - Technology concept formulated' },
  { value: 'TRL_3', label: 'TRL 3 - Experimental proof of concept' },
  { value: 'TRL_4', label: 'TRL 4 - Technology validated in laboratory' },
  { value: 'TRL_5', label: 'TRL 5 - Technology validated in relevant environment' },
  { value: 'TRL_6', label: 'TRL 6 - Prototype demonstrated' },
  { value: 'TRL_7', label: 'TRL 7 - System prototype in operational environment' },
  { value: 'TRL_8', label: 'TRL 8 - System complete and qualified' },
  { value: 'TRL_9', label: 'TRL 9 - Actual system proven in operational environment' },
];

const tabs = [
  { id: 'basic', label: 'Basic Info' },
  { id: 'problem', label: 'Problem' },
  { id: 'solution', label: 'Solution' },
  { id: 'people', label: 'Team & Guides' },
  { id: 'planning', label: 'Planning' },
  { id: 'impact', label: 'Impact' },
];

export default function NewProjectPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('basic');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    setValue,
  } = useForm<ProjectForm>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      trl: 'TRL_1',
      targetTRL: 'TRL_4',
      academicYear: '2024-25',
    },
  });

  const onSubmit = async (data: ProjectForm) => {
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) {
        toast.error(result.error?.message || 'Failed to create project');
        return;
      }

      toast.success('Project created successfully!');
      router.push(`/projects/${result.data.id}`);
    } catch {
      toast.error('An unexpected error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderTabContent = (tabId: string) => {
    switch (tabId) {
      case 'basic':
        return (
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="title">Project Title *</Label>
                <Input
                  id="title"
                  placeholder="Enter project title"
                  {...register('title')}
                  aria-invalid={!!errors.title}
                />
                {errors.title && <p className="text-sm text-red-500" role="alert">{errors.title.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="projectCode">Project Code *</Label>
                <Input
                  id="projectCode"
                  placeholder="e.g., PIH-2024-001"
                  {...register('projectCode')}
                  aria-invalid={!!errors.projectCode}
                />
                {errors.projectCode && <p className="text-sm text-red-500" role="alert">{errors.projectCode.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="departmentId">Department *</Label>
                <Select onValueChange={(v) => setValue('departmentId', v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    {departments.map((d) => (
                      <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.departmentId && <p className="text-sm text-red-500" role="alert">{errors.departmentId.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="academicYear">Academic Year *</Label>
                <Select onValueChange={(v) => setValue('academicYear', v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select year" />
                  </SelectTrigger>
                  <SelectContent>
                    {academicYears.map((y) => (
                      <SelectItem key={y} value={y}>{y}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.academicYear && <p className="text-sm text-red-500" role="alert">{errors.academicYear.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="projectType">Project Type *</Label>
                <Select onValueChange={(v) => setValue('projectType', v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    {projectTypes.map((t) => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.projectType && <p className="text-sm text-red-500" role="alert">{errors.projectType.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="domain">Domain *</Label>
                <Input
                  id="domain"
                  placeholder="e.g., IoT, AI, Robotics"
                  {...register('domain')}
                  aria-invalid={!!errors.domain}
                />
                {errors.domain && <p className="text-sm text-red-500" role="alert">{errors.domain.message}</p>}
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="keywords">Keywords</Label>
                <Input
                  id="keywords"
                  placeholder="Comma-separated keywords"
                  {...register('keywords')}
                />
                <p className="text-sm text-gray-500 dark:text-gray-400">IoT, Smart Agriculture, Sensors, Automation</p>
              </div>
            </div>
          </div>
        );
      case 'problem':
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="problemStatement">Problem Statement *</Label>
              <Textarea
                id="problemStatement"
                placeholder="Describe the problem you're solving in detail..."
                rows={6}
                {...register('problemStatement')}
                aria-invalid={!!errors.problemStatement}
              />
              {errors.problemStatement && <p className="text-sm text-red-500" role="alert">{errors.problemStatement.message}</p>}
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="targetUsers">Target Users</Label>
                <Textarea
                  id="targetUsers"
                  placeholder="Who will benefit from this solution?"
                  rows={3}
                  {...register('targetUsers')}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="existingSolution">Existing Solutions</Label>
                <Textarea
                  id="existingSolution"
                  placeholder="What solutions currently exist?"
                  rows={3}
                  {...register('existingSolution')}
                />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="gap">Gap Analysis</Label>
                <Textarea
                  id="gap"
                  placeholder="What is missing in current solutions?"
                  rows={3}
                  {...register('gap')}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="constraints">Constraints</Label>
                <Textarea
                  id="constraints"
                  placeholder="Technical, budget, time, regulatory constraints"
                  rows={3}
                  {...register('constraints')}
                />
              </div>
            </div>
          </div>
        );
      case 'solution':
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="proposedSolution">Proposed Solution *</Label>
              <Textarea
                id="proposedSolution"
                placeholder="Describe your proposed solution..."
                rows={6}
                {...register('proposedSolution')}
                aria-invalid={!!errors.proposedSolution}
              />
              {errors.proposedSolution && <p className="text-sm text-red-500" role="alert">{errors.proposedSolution.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="expectedOutcome">Expected Outcome *</Label>
              <Textarea
                id="expectedOutcome"
                placeholder="What will be the final deliverable?"
                rows={3}
                {...register('expectedOutcome')}
                aria-invalid={!!errors.expectedOutcome}
              />
              {errors.expectedOutcome && <p className="text-sm text-red-500" role="alert">{errors.expectedOutcome.message}</p>}
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="technologies">Technologies</Label>
                <Textarea
                  id="technologies"
                  placeholder="Key technologies used"
                  rows={3}
                  {...register('technologies')}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="hardware">Hardware Requirements</Label>
                <Textarea
                  id="hardware"
                  placeholder="Hardware components needed"
                  rows={3}
                  {...register('hardware')}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="software">Software Requirements</Label>
                <Textarea
                  id="software"
                  placeholder="Software tools and platforms"
                  rows={3}
                  {...register('software')}
                />
              </div>
            </div>
          </div>
        );
      case 'people':
        return (
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="students">Team Members (Student IDs/Names)</Label>
                <Textarea
                  id="students"
                  placeholder="List team members, one per line"
                  rows={4}
                  {...register('students')}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="teamLeader">Team Leader</Label>
                <Input
                  id="teamLeader"
                  placeholder="Team leader name/ID"
                  {...register('teamLeader')}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="academicGuide">Academic Guide</Label>
                <Input
                  id="academicGuide"
                  placeholder="Faculty guide name"
                  {...register('academicGuide')}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="industryGuide">Industry Guide (Optional)</Label>
                <Input
                  id="industryGuide"
                  placeholder="Industry mentor name"
                  {...register('industryGuide')}
                />
              </div>
            </div>
          </div>
        );
      case 'planning':
        return (
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="startDate">Start Date</Label>
                <Input
                  id="startDate"
                  type="date"
                  {...register('startDate')}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="endDate">End Date</Label>
                <Input
                  id="endDate"
                  type="date"
                  {...register('endDate')}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="budgetEstimate">Estimated Budget (₹)</Label>
                <Input
                  id="budgetEstimate"
                  type="number"
                  placeholder="100000"
                  {...register('budgetEstimate')}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="milestones">Key Milestones</Label>
              <Textarea
                id="milestones"
                placeholder="List major milestones with dates, one per line"
                rows={5}
                {...register('milestones')}
              />
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Example: Literature Review - 2024-02-15, Prototype Design - 2024-03-01, Testing - 2024-04-15
              </p>
            </div>
          </div>
        );
      case 'impact':
        return (
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="trl">Current TRL *</Label>
                <Select onValueChange={(v) => setValue('trl', v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select TRL" />
                  </SelectTrigger>
                  <SelectContent>
                    {trlLevels.map((t) => (
                      <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.trl && <p className="text-sm text-red-500" role="alert">{errors.trl.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="targetTRL">Target TRL *</Label>
                <Select onValueChange={(v) => setValue('targetTRL', v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select target TRL" />
                  </SelectTrigger>
                  <SelectContent>
                    {trlLevels.map((t) => (
                      <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.targetTRL && <p className="text-sm text-red-500" role="alert">{errors.targetTRL.message}</p>}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="sdgIds">SDG Mapping</Label>
              <Textarea
                id="sdgIds"
                placeholder="SDG numbers (e.g., 2, 6, 13)"
                rows={2}
                {...register('sdgIds')}
              />
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Sustainable Development Goals this project addresses (e.g., 2 - Zero Hunger, 6 - Clean Water)
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="nationalPriorities">National Priorities</Label>
                <Textarea
                  id="nationalPriorities"
                  placeholder="Digital India, Make in India, etc."
                  rows={3}
                  {...register('nationalPriorities')}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="industryRelevance">Industry Relevance</Label>
                <Textarea
                  id="industryRelevance"
                  placeholder="How does this align with industry needs?"
                  rows={3}
                  {...register('industryRelevance')}
                />
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link href="/projects" className="flex items-center gap-2 text-gray-500 hover:text-gray-900 dark:hover:text-white">
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">New Project</h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-6">
            {tabs.map((tab) => (
              <TabsTrigger key={tab.id} value={tab.id}>{tab.label}</TabsTrigger>
            ))}
          </TabsList>

          {tabs.map((tab) => (
            <TabsContent key={tab.id} value={tab.id} className="pt-4">
              <Card>
                <CardHeader>
                  <CardTitle>{tab.label}</CardTitle>
                </CardHeader>
                <CardContent>{renderTabContent(tab.id)}</CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>

        <div className="flex items-center justify-end gap-4 pt-4 border-t dark:border-gray-700">
          <Button type="button" variant="outline" asChild>
            <Link href="/projects">Cancel</Link>
          </Button>
          <Button type="button" variant="outline" onClick={() => toast.info('Draft saved')}>
            <Save className="mr-2 h-4 w-4" />
            Save Draft
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            Create Project
          </Button>
        </div>
      </form>
    </div>
  );
}