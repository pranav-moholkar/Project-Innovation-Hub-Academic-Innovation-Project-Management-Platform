'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils/cn';
import {
  LayoutDashboard,
  FolderKanban,
  Users,
  BookOpen,
  Search,
  Target,
  Factory,
  Hammer,
  FlaskConical,
  FileText,
  BarChart3,
  Brain,
  Bell,
  Settings,
  Shield,
  Building2,
  UserCog,
  GraduationCap,
  Briefcase,
  Lightbulb,
  Award,
  Rocket,
  Database,
  Globe,
  Calendar,
} from 'lucide-react';
import { useSession } from '@/lib/auth/client';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Projects', href: '/projects', icon: FolderKanban },
  { name: 'Teams', href: '/teams', icon: Users },
  { name: 'People', href: '/people', icon: GraduationCap },
  { name: 'Repository', href: '/repository', icon: Database },
  { name: 'Challenges', href: '/challenges', icon: Target },
  { name: 'Industry', href: '/industry', icon: Briefcase },
  { name: 'Prototype', href: '/prototype', icon: Hammer },
  { name: 'Research & IPR', href: '/research', icon: FlaskConical },
  { name: 'Documents', href: '/documents', icon: FileText },
  { name: 'Impact', href: '/impact', icon: Award },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'AI Intelligence', href: '/ai', icon: Brain },
];

const adminNavigation = [
  { name: 'Administration', href: '/admin', icon: Shield },
  { name: 'Users', href: '/admin/users', icon: UserCog },
  { name: 'Departments', href: '/admin/departments', icon: Building2 },
  { name: 'Academic Years', href: '/admin/academic-years', icon: Calendar },
  { name: 'Roles & Permissions', href: '/admin/roles', icon: Shield },
  { name: 'Evaluation Rubrics', href: '/admin/rubrics', icon: Award },
  { name: 'System Config', href: '/admin/config', icon: Settings },
  { name: 'Audit Logs', href: '/admin/audit', icon: FileText },
  { name: 'Integrations', href: '/admin/integrations', icon: Globe },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user } = useSession();

  return (
    <aside className="fixed left-0 top-16 z-40 h-[calc(100vh-4rem)] w-64 border-r bg-white px-4 py-4 dark:bg-gray-900 dark:border-gray-700 lg:static lg:h-auto lg:w-64 lg:border-0 lg:p-0">
      <nav className="flex flex-col space-y-1" aria-label="Main navigation">
        {navigation.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-teal/10 text-teal dark:bg-teal/20'
                  : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white'
              )}
              aria-current={isActive ? 'page' : undefined}
            >
              <item.icon className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
              <span>{item.name}</span>
            </Link>
          );
        })}

        {user?.role === 'SYSTEM_ADMINISTRATOR' || user?.role === 'MANAGEMENT' ? (
          <>
            <div className="border-t border-gray-200 my-2 dark:border-gray-700" />
            <p className="px-3 py-1 text-xs font-semibold text-gray-500 uppercase tracking-wider dark:text-gray-400">
              Administration
            </p>
            {adminNavigation.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-teal/10 text-teal dark:bg-teal/20'
                      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white'
                  )}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <item.icon className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </>
        ) : null}
      </nav>
    </aside>
  );
}