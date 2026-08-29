'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Link from 'next/link';
import { Search, Filter, FileText, Upload, Download, Eye, Edit, Trash2, Plus, Paperclip, FileType } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

const documentTypes = [
  { value: 'PROJECT_REPORT', label: 'Project Report', icon: FileText },
  { value: 'ABSTRACT', label: 'Abstract', icon: FileText },
  { value: 'LITERATURE_REVIEW', label: 'Literature Review', icon: FileText },
  { value: 'RESEARCH_PAPER', label: 'Research Paper', icon: FileText },
  { value: 'CONFERENCE_PAPER', label: 'Conference Paper', icon: FileText },
  { value: 'IEEE_PAPER', label: 'IEEE Paper', icon: FileText },
  { value: 'PATENT_DRAFT', label: 'Patent Draft', icon: FileText },
  { value: 'PRESENTATION', label: 'Presentation', icon: FileText },
];

const mockDocuments = [
  { id: '1', name: 'Smart Irrigation - Final Report.pdf', type: 'PROJECT_REPORT', project: 'Smart Irrigation System', size: '2.4 MB', version: 3, uploadedBy: 'John Doe', date: '2024-01-15', visibility: 'team' },
  { id: '2', name: 'AI Health Monitor - Literature Review.docx', type: 'LITERATURE_REVIEW', project: 'AI-Powered Health Monitor', size: '1.8 MB', version: 2, uploadedBy: 'Jane Smith', date: '2024-01-10', visibility: 'private' },
  { id: '3', name: 'Solar Purifier - Patent Draft.pdf', type: 'PATENT_DRAFT', project: 'Solar Water Purifier', size: '3.1 MB', version: 1, uploadedBy: 'Bob Wilson', date: '2024-01-08', visibility: 'guide' },
  { id: '4', name: 'Blockchain Supply Chain - Presentation.pptx', type: 'PRESENTATION', project: 'Blockchain Supply Chain', size: '5.2 MB', version: 1, uploadedBy: 'Alice Brown', date: '2024-01-05', visibility: 'public' },
  { id: '5', name: 'Drone Delivery - Research Paper.tex', type: 'RESEARCH_PAPER', project: 'Drone Delivery System', size: '890 KB', version: 1, uploadedBy: 'Charlie Davis', date: '2024-01-03', visibility: 'private' },
];

function DocumentCard({ doc }: { doc: typeof mockDocuments[0] }) {
  const typeInfo = documentTypes.find(t => t.value === doc.type);
  const getVisibilityVariant = (vis: string) => {
    const variants: Record<string, 'default' | 'secondary' | 'destructive' | 'success' | 'warning' | 'info'> = {
      public: 'success',
      team: 'info',
      guide: 'warning',
      private: 'secondary',
    };
    return variants[vis] || 'secondary';
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <FileType className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="min-w-0">
              <p className="font-medium text-gray-900 dark:text-white truncate">{doc.name}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">{doc.project} • v{doc.version}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="outline" className="text-xs">{typeInfo?.label || doc.type}</Badge>
            <Badge variant={getVisibilityVariant(doc.visibility)} className="text-xs">{doc.visibility}</Badge>
            <span className="text-xs text-gray-500 dark:text-gray-400">{doc.size}</span>
            <span className="text-xs text-gray-500 dark:text-gray-400">{doc.date}</span>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" className="h-8 w-8"><Eye className="h-4 w-4" /></Button>
              <Button variant="ghost" size="icon" className="h-8 w-8"><Download className="h-4 w-4" /></Button>
              <Button variant="ghost" size="icon" className="h-8 w-8"><Edit className="h-4 w-4" /></Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500"><Trash2 className="h-4 w-4" /></Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function DocumentsPage() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('my-documents');
  const [typeFilter, setTypeFilter] = useState('all');
  const [visibilityFilter, setVisibilityFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  const tabs = [
    { id: 'my-documents', label: 'My Documents' },
    { id: 'project-documents', label: 'Project Documents' },
    { id: 'shared', label: 'Shared with Me' },
    { id: 'templates', label: 'Templates' },
  ];

  const filteredDocuments = mockDocuments.filter((d) => {
    const matchesSearch = d.name.toLowerCase().includes(search.toLowerCase()) || d.project.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'all' || d.type === typeFilter;
    const matchesVis = visibilityFilter === 'all' || d.visibility === visibilityFilter;
    return matchesSearch && matchesType && matchesVis;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Documents</h1>
          <p className="text-gray-500 dark:text-gray-400">Manage project documents, reports, and research papers</p>
        </div>
        <Button asChild>
          <Link href="/documents/upload">
            <Upload className="mr-2 h-4 w-4" />
            Upload Document
          </Link>
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          {tabs.map((tab) => (
            <TabsTrigger key={tab.id} value={tab.id}>{tab.label}</TabsTrigger>
          ))}
        </TabsList>

        {tabs.map((tab) => (
          <TabsContent key={tab.id} value={tab.id} className="pt-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex flex-col sm:flex-row gap-4 mb-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <Input
                      placeholder="Search documents..."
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
                  <div className="mb-4 flex flex-wrap gap-4">
                    <Select value={typeFilter} onValueChange={setTypeFilter}>
                      <SelectTrigger className="w-[200px]">
                        <SelectValue placeholder="Document Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        {documentTypes.map((t) => <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <Select value={visibilityFilter} onValueChange={setVisibilityFilter}>
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Visibility" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Visibility</SelectItem>
                        <SelectItem value="public">Public</SelectItem>
                        <SelectItem value="team">Team</SelectItem>
                        <SelectItem value="guide">Guide</SelectItem>
                        <SelectItem value="private">Private</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                <div className="space-y-3">
                  {filteredDocuments.map((doc) => (
                    <DocumentCard key={doc.id} doc={doc} />
                  ))}
                  {filteredDocuments.length === 0 && (
                    <div className="text-center py-12">
                      <FileText className="h-12 w-12 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
                      <p className="text-gray-500 dark:text-gray-400">No documents found.</p>
                      <Button asChild className="mt-4">
                        <Link href="/documents/upload">
                          <Upload className="mr-2 h-4 w-4" />
                          Upload Your First Document
                        </Link>
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}