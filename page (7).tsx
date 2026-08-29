'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, Filter, Target, Building2, Globe, Leaf, Heart, Zap, Wrench, Plus, ChevronRight, Clock, Users, Award } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

const mockChallenges = [
  {
    id: '1',
    title: 'Smart Waste Management for Urban Areas',
    category: 'ENVIRONMENT',
    organization: 'Municipal Corporation',
    location: 'Mumbai, Maharashtra',
    impact: 'High',
    budget: 500000,
    trl: 3,
    sdgs: [11, 12, 13],
    deadline: '2024-03-15',
    status: 'OPEN',
    description: 'Develop IoT-based waste monitoring and collection optimization system',
  },
  {
    id: '2',
    title: 'AI-Based Crop Disease Detection',
    category: 'AGRICULTURE',
    organization: 'AgriTech Solutions Ltd',
    location: 'Punjab, Haryana',
    impact: 'High',
    budget: 750000,
    trl: 4,
    sdgs: [2, 9, 15],
    deadline: '2024-04-01',
    status: 'MENTORED',
    description: 'Computer vision system for early detection of crop diseases using drone imagery',
  },
  {
    id: '3',
    title: 'Low-Cost Water Purification for Rural Communities',
    category: 'RURAL_PROBLEMS',
    organization: 'NGO WaterAid',
    location: 'Rajasthan, Gujarat',
    impact: 'Critical',
    budget: 300000,
    trl: 5,
    sdgs: [3, 6, 10],
    deadline: '2024-02-28',
    status: 'OPEN',
    description: 'Sustainable, low-maintenance water purification technology for remote villages',
  },
  {
    id: '4',
    title: 'Telemedicine Platform for Remote Healthcare',
    category: 'HEALTHCARE',
    organization: 'Health Ministry',
    location: 'Nationwide',
    impact: 'High',
    budget: 1000000,
    trl: 4,
    sdgs: [3, 9, 10],
    deadline: '2024-05-01',
    status: 'EVALUATED',
    description: 'AI-powered telemedicine platform with vernacular language support',
  },
  {
    id: '5',
    title: 'Energy-Efficient Building Management System',
    category: 'TECHNOLOGY_CHALLENGES',
    organization: 'GreenBuild Corp',
    location: 'Bangalore, Delhi',
    impact: 'Medium',
    budget: 600000,
    trl: 3,
    sdgs: [7, 9, 11],
    deadline: '2024-03-31',
    status: 'OPEN',
    description: 'IoT-based smart building energy management with predictive analytics',
  },
];

const categories = [
  { value: 'all', label: 'All', icon: Target },
  { value: 'OPEN', label: 'Open Challenges', icon: Target },
  { value: 'INDUSTRY_PROBLEMS', label: 'Industry Problems', icon: Building2 },
  { value: 'GOVERNMENT_PROBLEMS', label: 'Government', icon: Globe },
  { value: 'RURAL_PROBLEMS', label: 'Rural Problems', icon: Leaf },
  { value: 'AGRICULTURE', label: 'Agriculture', icon: Leaf },
  { value: 'HEALTHCARE', label: 'Healthcare', icon: Heart },
  { value: 'ENVIRONMENT', label: 'Environment', icon: Globe },
  { value: 'TECHNOLOGY_CHALLENGES', label: 'Tech Challenges', icon: Zap },
];

const statuses = ['All', 'OPEN', 'MENTORED', 'EVALUATED', 'SPONSORED', 'PILOTED', 'CLOSED'];

function ChallengeCard({ challenge }: { challenge: typeof mockChallenges[0] }) {
  const getCategoryIcon = (cat: string) => {
    const icons: Record<string, typeof Target> = {
      OPEN: Target,
      INDUSTRY_PROBLEMS: Building2,
      GOVERNMENT_PROBLEMS: Globe,
      RURAL_PROBLEMS: Leaf,
      AGRICULTURE: Leaf,
      HEALTHCARE: Heart,
      ENVIRONMENT: Globe,
      TECHNOLOGY_CHALLENGES: Zap,
    };
    return icons[cat] || Target;
  };

  const getStatusVariant = (status: string) => {
    const variants: Record<string, 'default' | 'secondary' | 'destructive' | 'success' | 'warning' | 'info'> = {
      OPEN: 'default',
      MENTORED: 'info',
      EVALUATED: 'warning',
      SPONSORED: 'success',
      PILOTED: 'success',
      CLOSED: 'secondary',
    };
    return variants[status] || 'default';
  };

  const CategoryIcon = getCategoryIcon(challenge.category);

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-2">
              <CategoryIcon className="h-4 w-4 text-teal-600 dark:text-teal-400" />
              <h3 className="font-semibold text-gray-900 dark:text-white truncate">{challenge.title}</h3>
              <Badge variant={getStatusVariant(challenge.status)} className="text-xs">
                {challenge.status.replace(/_/g, ' ')}
              </Badge>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2 line-clamp-2">{challenge.description}</p>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-3">
              <span className="flex items-center gap-1">
                <Building2 className="h-3 w-3" />
                {challenge.organization}
              </span>
              <span className="flex items-center gap-1">
                <Globe className="h-3 w-3" />
                {challenge.location}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                Deadline: {challenge.deadline}
              </span>
            </div>

            <div className="flex flex-wrap gap-2 mb-3">
              {challenge.sdgs.map((sdg) => (
                <Badge key={sdg} variant="outline" className="text-xs">SDG {sdg}</Badge>
              ))}
            </div>

            <div className="flex items-center gap-4 text-sm">
              <span className="flex items-center gap-1 font-medium text-green-600 dark:text-green-400">
                <Award className="h-3 w-3" />
                ₹{challenge.budget.toLocaleString()}
              </span>
              <span className="flex items-center gap-1">
                <Target className="h-3 w-3" />
                TRL {challenge.trl}
              </span>
              <span className="flex items-center gap-1">
                <Users className="h-3 w-3" />
                Impact: {challenge.impact}
              </span>
            </div>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href={`/challenges/${challenge.id}`}>
              View Details
              <ChevronRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default function ChallengesPage() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [statusFilter, setStatusFilter] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  const tabs = ['all', 'open', 'mentored', 'my-applications', 'industry'];

  const filteredChallenges = mockChallenges.filter((c) => {
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase()) || c.organization.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Challenges</h1>
          <p className="text-gray-500 dark:text-gray-400">Explore real-world problems and contribute solutions</p>
        </div>
        <Button asChild>
          <Link href="/challenges/new">
            <Plus className="mr-2 h-4 w-4" />
            Post Challenge
          </Link>
        </Button>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <Button
            key={cat.value}
            variant={activeTab === cat.value ? 'default' : 'outline'}
            size="sm"
            onClick={() => setActiveTab(cat.value)}
            className="gap-1"
          >
            <cat.icon className="h-4 w-4" />
            {cat.label}
          </Button>
        ))}
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Search challenges..."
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
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  {statuses.map((s) => <SelectItem key={s} value={s}>{s === 'All' ? 'All Statuses' : s.replace(/_/g, ' ')}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          )}
        </CardContent>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        {tabs.map((tab) => (
          <TabsContent key={tab} value={tab} className="pt-4">
            <div className="space-y-4">
              {filteredChallenges.map((challenge) => (
                <ChallengeCard key={challenge.id} challenge={challenge} />
              ))}
              {filteredChallenges.length === 0 && (
                <Card>
                  <CardContent className="py-12 text-center">
                    <p className="text-gray-500 dark:text-gray-400">No challenges found matching your criteria.</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}