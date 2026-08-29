'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TrendingUp, TrendingDown, Users, Award, Target, Factory, Lightbulb, BookOpen, BarChart3, PieChart, LineChart, Download } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

const kpis = [
  { name: 'Total Projects', value: '247', change: '+12%', trend: 'up', icon: BookOpen, color: 'text-blue-600' },
  { name: 'Active Projects', value: '89', change: '+5%', trend: 'up', icon: TrendingUp, color: 'text-teal-600' },
  { name: 'Completed Projects', value: '158', change: '+8%', trend: 'up', icon: Award, color: 'text-green-600' },
  { name: 'Industry Projects', value: '34', change: '+3%', trend: 'up', icon: Factory, color: 'text-amber-600' },
  { name: 'Funded Projects', value: '67', change: '+15%', trend: 'up', icon: Lightbulb, color: 'text-purple-600' },
  { name: 'Prototype Projects', value: '23', change: '+2%', trend: 'up', icon: Target, color: 'text-orange-600' },
  { name: 'Patents Filed', value: '45', change: '+7%', trend: 'up', icon: Award, color: 'text-red-600' },
  { name: 'Publications', value: '132', change: '+10%', trend: 'up', icon: BookOpen, color: 'text-indigo-600' },
  { name: 'Startups Incubated', value: '12', change: '+2', trend: 'up', icon: Lightbulb, color: 'text-pink-600' },
];

const departmentData = [
  { name: 'Computer Science', projects: 67, active: 28, completed: 39, score: 84 },
  { name: 'Electronics', projects: 45, active: 18, completed: 27, score: 79 },
  { name: 'Mechanical', projects: 38, active: 15, completed: 23, score: 76 },
  { name: 'Civil', projects: 29, active: 10, completed: 19, score: 72 },
  { name: 'Electrical', projects: 32, active: 12, completed: 20, score: 74 },
  { name: 'Aerospace', projects: 18, active: 6, completed: 12, score: 81 },
];

const trlData = [
  { trl: 'TRL 1-2', count: 34, percentage: 14 },
  { trl: 'TRL 3-4', count: 67, percentage: 27 },
  { trl: 'TRL 5-6', count: 89, percentage: 36 },
  { trl: 'TRL 7-8', count: 45, percentage: 18 },
  { trl: 'TRL 9', count: 12, percentage: 5 },
];

const sdgData = [
  { sdg: 'SDG 9', name: 'Industry, Innovation', count: 67 },
  { sdg: 'SDG 3', name: 'Good Health', count: 45 },
  { sdg: 'SDG 7', name: 'Clean Energy', count: 38 },
  { sdg: 'SDG 6', name: 'Clean Water', count: 29 },
  { sdg: 'SDG 13', name: 'Climate Action', count: 28 },
  { sdg: 'SDG 11', name: 'Sustainable Cities', count: 24 },
  { sdg: 'SDG 2', name: 'Zero Hunger', count: 18 },
  { sdg: 'SDG 12', name: 'Responsible Consumption', count: 15 },
];

const monthlyData = [
  { month: 'Jan', projects: 12, completed: 8, industry: 3 },
  { month: 'Feb', projects: 15, completed: 10, industry: 4 },
  { month: 'Mar', projects: 18, completed: 12, industry: 5 },
  { month: 'Apr', projects: 14, completed: 9, industry: 4 },
  { month: 'May', projects: 16, completed: 11, industry: 5 },
  { month: 'Jun', projects: 20, completed: 14, industry: 6 },
  { month: 'Jul', projects: 18, completed: 13, industry: 5 },
  { month: 'Aug', projects: 22, completed: 15, industry: 7 },
  { month: 'Sep', projects: 19, completed: 12, industry: 6 },
  { month: 'Oct', projects: 21, completed: 14, industry: 5 },
  { month: 'Nov', projects: 17, completed: 10, industry: 4 },
  { month: 'Dec', projects: 15, completed: 8, industry: 3 },
];

function KPICard({ kpi }: { kpi: typeof kpis[0] }) {
  const Icon = kpi.icon;
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{kpi.name}</p>
            <p className="text-3xl font-bold mt-1">{kpi.value}</p>
            <div className="flex items-center gap-1 mt-2">
              {kpi.trend === 'up' ? (
                <TrendingUp className="h-4 w-4 text-green-500" />
              ) : (
                <TrendingDown className="h-4 w-4 text-red-500" />
              )}
              <span className="text-sm font-medium text-green-500 dark:text-green-400">{kpi.change}</span>
            </div>
          </div>
          <div className={cn('p-3 rounded-xl bg-opacity-10', kpi.color.replace('text-', 'bg-'))}>
            <Icon className="h-6 w-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function DepartmentTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Projects by Department</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b dark:border-gray-700">
                <th className="text-left p-3 font-medium text-gray-500 dark:text-gray-400">Department</th>
                <th className="text-right p-3 font-medium text-gray-500 dark:text-gray-400">Total</th>
                <th className="text-right p-3 font-medium text-gray-500 dark:text-gray-400">Active</th>
                <th className="text-right p-3 font-medium text-gray-500 dark:text-gray-400">Completed</th>
                <th className="text-right p-3 font-medium text-gray-500 dark:text-gray-400">Avg Score</th>
              </tr>
            </thead>
            <tbody>
              {departmentData.map((dept) => (
                <tr key={dept.name} className="border-b dark:border-gray-700">
                  <td className="p-3 font-medium">{dept.name}</td>
                  <td className="text-right p-3">{dept.projects}</td>
                  <td className="text-right p-3 text-teal-600 dark:text-teal-400">{dept.active}</td>
                  <td className="text-right p-3 text-green-600 dark:text-green-400">{dept.completed}</td>
                  <td className="text-right p-3 font-medium">{dept.score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

function TRLChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Projects by TRL Level</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {trlData.map((item) => (
            <div key={item.trl} className="space-y-1">
              <div className="flex justify-between text-sm">
                <span>{item.trl}</span>
                <span className="font-medium">{item.count} ({item.percentage}%)</span>
              </div>
              <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-teal-500 transition-all"
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function SDGChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Projects by SDG</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {sdgData.map((item) => (
            <div key={item.sdg} className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="font-medium">{item.sdg}</span>
                <span>{item.name}</span>
                <span className="font-medium">{item.count}</span>
              </div>
              <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-500 transition-all"
                  style={{ width: `${(item.count / 67) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function MonthlyChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Monthly Project Trends</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {monthlyData.map((item) => (
            <div key={item.month} className="flex items-center gap-4">
              <span className="w-16 text-sm font-medium">{item.month}</span>
              <div className="flex-1 h-6 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden relative">
                <div
                  className="h-full bg-blue-500"
                  style={{ width: `${(item.projects / 22) * 100}%` }}
                />
                <div
                  className="absolute top-0 right-0 h-full bg-green-500"
                  style={{ width: `${(item.completed / 15) * 100}%` }}
                />
                <div
                  className="absolute top-0 right-0 h-full bg-amber-500"
                  style={{ width: `${(item.industry / 7) * 100}%` }}
                />
              </div>
              <span className="w-24 text-sm text-right">{item.projects}</span>
            </div>
          ))}
          <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mt-2">
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-blue-500" /> New Projects</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-green-500" /> Completed</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-amber-500" /> Industry</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState('year');
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics Dashboard</h1>
          <p className="text-gray-500 dark:text-gray-400">Institutional innovation metrics and insights</p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Time Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="month">Last Month</SelectItem>
              <SelectItem value="quarter">Last Quarter</SelectItem>
              <SelectItem value="year">Last Year</SelectItem>
              <SelectItem value="all">All Time</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {kpis.map((kpi) => (
          <KPICard key={kpi.name} kpi={kpi} />
        ))}
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="departments">Departments</TabsTrigger>
          <TabsTrigger value="trl">TRL Distribution</TabsTrigger>
          <TabsTrigger value="sdg">SDG Mapping</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="pt-4">
          <div className="grid gap-6 lg:grid-cols-2">
            <MonthlyChart />
            <DepartmentTable />
          </div>
        </TabsContent>

        <TabsContent value="departments" className="pt-4">
          <DepartmentTable />
        </TabsContent>

        <TabsContent value="trl" className="pt-4">
          <div className="grid gap-6 lg:grid-cols-2">
            <TRLChart />
            <Card>
              <CardHeader>
                <CardTitle>TRL Progression</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-500 dark:text-gray-400">TRL progression tracking coming soon...</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="sdg" className="pt-4">
          <div className="grid gap-6 lg:grid-cols-2">
            <SDGChart />
            <Card>
              <CardHeader>
                <CardTitle>National Priority Mapping</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-500 dark:text-gray-400">National priority alignment coming soon...</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}