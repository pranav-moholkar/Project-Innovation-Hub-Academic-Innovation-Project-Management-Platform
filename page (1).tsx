'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Sparkles, Brain, FileText, Target, Award, Lightbulb, Search, Zap, Loader2, Copy, Download } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

const aiTools = [
  { id: 'requirements', name: 'Requirements Generator', description: 'Generate functional & non-functional requirements from problem statement', icon: FileText, category: 'Planning' },
  { id: 'summary', name: 'Project Summarizer', description: 'Create executive summaries and project overviews', icon: FileText, category: 'Documentation' },
  { id: 'sdg', name: 'SDG Mapper', description: 'Automatically map projects to relevant SDGs', icon: Target, category: 'Impact' },
  { id: 'priority', name: 'National Priority Mapper', description: 'Map projects to national development priorities', icon: Award, category: 'Impact' },
  { id: 'tech', name: 'Technology Recommender', description: 'Suggest relevant technologies for your project', icon: Lightbulb, category: 'Planning' },
  { id: 'guide', name: 'Guide Matcher', description: 'Find suitable academic/industry guides', icon: Search, category: 'Team' },
  { id: 'project-match', name: 'Project Matcher', description: 'Match students to suitable projects', icon: Lightbulb, category: 'Team' },
  { id: 'ranking', name: 'Ranking Explainer', description: 'AI explanations for project rankings', icon: Award, category: 'Evaluation' },
  { id: 'report', name: 'Report Drafter', description: 'Generate project report drafts', icon: FileText, category: 'Documentation' },
  { id: 'paper', name: 'Paper Outline Generator', description: 'Create research paper structures', icon: FileText, category: 'Research' },
  { id: 'journal', name: 'Journal Recommender', description: 'Find suitable journals for publication', icon: Search, category: 'Research' },
  { id: 'risk', name: 'Risk Analyzer', description: 'Identify project risks and mitigation strategies', icon: Zap, category: 'Planning' },
  { id: 'similarity', name: 'Similarity Checker', description: 'Check originality and find similar projects', icon: Search, category: 'Quality' },
];

function AIToolCard({ tool }: { tool: typeof aiTools[0] }) {
  const Icon = tool.icon;
  return (
    <Card className="hover:shadow-md transition-shadow cursor-pointer">
      <CardContent className="p-5">
        <div className="flex items-start gap-4">
          <div className={cn('p-3 rounded-xl bg-teal-100 dark:bg-teal-900/30', tool.category === 'Planning' && 'bg-blue-100 dark:bg-blue-900/30', tool.category === 'Research' && 'bg-purple-100 dark:bg-purple-900/30', tool.category === 'Team' && 'bg-amber-100 dark:bg-amber-900/30', tool.category === 'Impact' && 'bg-green-100 dark:bg-green-900/30', tool.category === 'Evaluation' && 'bg-red-100 dark:bg-red-900/30', tool.category === 'Quality' && 'bg-orange-100 dark:bg-orange-900/30', tool.category === 'Documentation' && 'bg-indigo-100 dark:bg-indigo-900/30')}>
            <Icon className="h-5 w-5 text-teal-600 dark:text-teal-400" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-gray-900 dark:text-white">{tool.name}</h3>
              <Badge variant="secondary" className="text-xs">{tool.category}</Badge>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{tool.description}</p>
          </div>
          <Sparkles className="h-5 w-5 text-amber-500" />
        </div>
      </CardContent>
    </Card>
  );
}

function RequirementsGenerator() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!input.trim()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setOutput(`# AI-Generated Requirements Draft

## Functional Requirements
1. **User Authentication**: Secure login/registration with role-based access
2. **Project Management**: CRUD operations for projects with status tracking
3. **Team Collaboration**: Team formation, member management, role assignment
4. **Milestone Tracking**: Create, update, and monitor project milestones
5. **Document Management**: Upload, version control, and sharing of documents
6. **Budget Management**: Plan, track, and approve project budgets
7. **Evaluation System**: Multi-criteria evaluation with scoring

## Non-Functional Requirements
1. **Performance**: Page load < 2s, API response < 500ms
2. **Security**: JWT authentication, RBAC, audit logging
3. **Scalability**: Support 10,000+ concurrent users
4. **Availability**: 99.9% uptime with automated failover
5. **Usability**: WCAG 2.1 AA compliance, responsive design
6. **Maintainability**: Modular architecture, comprehensive tests

## Technical Requirements
- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, PostgreSQL, Prisma ORM
- **Auth**: JWT with jose, bcrypt for passwords
- **Real-time**: WebSocket for notifications
- **Storage**: S3-compatible for documents
- **AI**: OpenAI API integration with RAG`);

    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Requirements Generator</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Problem Statement & Context</Label>
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Describe the problem, target users, constraints, technology preferences, and expected outcomes..."
              rows={6}
            />
          </div>
          <div className="flex gap-2">
            <Button onClick={generate} disabled={loading || !input.trim()}>
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              <Sparkles className="mr-2 h-4 w-4" />
              Generate Requirements
            </Button>
            {output && (
              <>
                <Button variant="outline" onClick={() => navigator.clipboard.writeText(output)}>
                  <Copy className="mr-2 h-4 w-4" />
                  Copy
                </Button>
                <Button variant="outline" onClick={() => {
                  const blob = new Blob([output], { type: 'text/markdown' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = 'requirements.md';
                  a.click();
                }}>
                  <Download className="mr-2 h-4 w-4" />
                  Download
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>

      {output && (
        <Card>
          <CardHeader className="flex items-center justify-between">
            <CardTitle>Generated Output</CardTitle>
            <Badge variant="outline">AI-Generated Draft - Review Before Use</Badge>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg font-mono text-sm whitespace-pre-wrap max-h-96 overflow-auto">
              {output}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

export default function AIPage() {
  const [activeTab, setActiveTab] = useState('tools');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">AI Intelligence</h1>
          <p className="text-gray-500 dark:text-gray-400">AI-powered tools for project innovation and development</p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="tools">AI Tools</TabsTrigger>
          <TabsTrigger value="requirements">Requirements Generator</TabsTrigger>
          <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
        </TabsList>

        <TabsContent value="tools" className="pt-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {aiTools.map((tool) => (
              <AIToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="requirements" className="pt-4">
          <RequirementsGenerator />
        </TabsContent>

        <TabsContent value="recommendations" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>AI Recommendations</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-500 dark:text-gray-400">Personalized recommendations coming soon...</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}