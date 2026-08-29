export type Role = 
  | 'STUDENT'
  | 'TEAM_LEADER'
  | 'ACADEMIC_GUIDE'
  | 'INDUSTRY_GUIDE'
  | 'HOD_DEPARTMENT_COORDINATOR'
  | 'PROJECT_COORDINATOR'
  | 'R_D_CELL'
  | 'IIC_INNOVATION_CELL'
  | 'INCUBATION_CENTRE'
  | 'INDUSTRY_PARTNER'
  | 'MANAGEMENT'
  | 'SYSTEM_ADMINISTRATOR';

export type Permission = 
  | 'users:*'
  | 'users:read'
  | 'users:create'
  | 'users:update'
  | 'users:delete'
  | 'projects:*'
  | 'projects:read'
  | 'projects:create'
  | 'projects:update'
  | 'projects:delete'
  | 'projects:approve'
  | 'projects:read-own'
  | 'projects:update-own'
  | 'projects:evaluate'
  | 'teams:*'
  | 'teams:read'
  | 'teams:create'
  | 'teams:update'
  | 'teams:delete'
  | 'guides:*'
  | 'guides:read'
  | 'guides:create'
  | 'guides:assign'
  | 'milestones:*'
  | 'milestones:read'
  | 'milestones:create'
  | 'milestones:update'
  | 'milestones:update-own'
  | 'milestones:delete'
  | 'budgets:*'
  | 'budgets:read'
  | 'budgets:create'
  | 'budgets:update'
  | 'budgets:approve'
  | 'documents:*'
  | 'documents:read'
  | 'documents:upload'
  | 'documents:delete'
  | 'evaluations:*'
  | 'evaluations:read'
  | 'evaluations:create'
  | 'evaluations:update'
  | 'challenges:*'
  | 'challenges:read'
  | 'challenges:create'
  | 'challenges:update'
  | 'challenges:mentor'
  | 'challenges:sponsor'
  | 'prototypes:*'
  | 'prototypes:read'
  | 'prototypes:create'
  | 'prototypes:update'
  | 'prototypes:fund'
  | 'research:*'
  | 'research:read'
  | 'research:create'
  | 'research:update'
  | 'analytics:*'
  | 'analytics:read'
  | 'settings:*'
  | 'settings:read'
  | 'settings:update'
  | 'audit:read'
  | 'ai:*';

const rolePermissions: Record<Role, Permission[]> = {
  STUDENT: [
    'projects:read',
    'projects:create',
    'projects:read-own',
    'projects:update-own',
    'teams:read',
    'teams:create',
    'milestones:read',
    'milestones:update-own',
    'documents:upload',
    'documents:read',
    'challenges:read',
    'prototypes:read',
    'research:read',
    'research:create',
  ],
  TEAM_LEADER: [
    'projects:read',
    'projects:create',
    'projects:read-own',
    'projects:update-own',
    'teams:read',
    'teams:create',
    'teams:update',
    'milestones:read',
    'milestones:create',
    'milestones:update-own',
    'documents:upload',
    'documents:read',
    'challenges:read',
    'prototypes:read',
    'research:read',
    'research:create',
  ],
  ACADEMIC_GUIDE: [
    'projects:read',
    'projects:update',
    'projects:evaluate',
    'teams:read',
    'milestones:read',
    'milestones:update',
    'documents:read',
    'evaluations:read',
    'evaluations:create',
    'evaluations:update',
    'challenges:read',
    'prototypes:read',
    'research:read',
    'analytics:read',
  ],
  INDUSTRY_GUIDE: [
    'projects:read',
    'projects:evaluate',
    'milestones:read',
    'documents:read',
    'evaluations:read',
    'evaluations:create',
    'challenges:read',
    'challenges:mentor',
    'prototypes:read',
    'prototypes:update',
    'analytics:read',
  ],
  HOD_DEPARTMENT_COORDINATOR: [
    'projects:read',
    'projects:create',
    'projects:update',
    'projects:approve',
    'teams:read',
    'teams:create',
    'guides:read',
    'guides:assign',
    'milestones:read',
    'milestones:create',
    'milestones:update',
    'budgets:read',
    'budgets:approve',
    'documents:read',
    'evaluations:read',
    'challenges:read',
    'prototypes:read',
    'analytics:read',
  ],
  PROJECT_COORDINATOR: [
    'projects:*',
    'teams:*',
    'guides:read',
    'guides:assign',
    'milestones:*',
    'budgets:read',
    'budgets:create',
    'budgets:update',
    'budgets:approve',
    'documents:read',
    'evaluations:read',
    'challenges:read',
    'prototypes:read',
    'analytics:read',
  ],
  R_D_CELL: [
    'projects:read',
    'projects:evaluate',
    'projects:update',
    'teams:read',
    'milestones:read',
    'documents:read',
    'evaluations:read',
    'evaluations:create',
    'challenges:read',
    'prototypes:read',
    'prototypes:fund',
    'research:*',
    'analytics:read',
  ],
  IIC_INNOVATION_CELL: [
    'projects:read',
    'projects:evaluate',
    'teams:read',
    'milestones:read',
    'documents:read',
    'evaluations:read',
    'challenges:read',
    'prototypes:read',
    'prototypes:fund',
    'research:read',
    'analytics:read',
  ],
  INCUBATION_CENTRE: [
    'projects:read',
    'projects:evaluate',
    'teams:read',
    'milestones:read',
    'documents:read',
    'prototypes:read',
    'prototypes:fund',
    'analytics:read',
  ],
  INDUSTRY_PARTNER: [
    'projects:read',
    'challenges:read',
    'challenges:create',
    'challenges:mentor',
    'challenges:sponsor',
    'prototypes:read',
    'prototypes:fund',
    'analytics:read',
  ],
  MANAGEMENT: [
    'projects:*',
    'teams:read',
    'guides:read',
    'milestones:read',
    'budgets:*',
    'documents:read',
    'evaluations:read',
    'challenges:read',
    'prototypes:read',
    'analytics:*',
    'settings:read',
    'audit:read',
  ],
  SYSTEM_ADMINISTRATOR: [
    'users:*',
    'projects:*',
    'teams:*',
    'guides:*',
    'milestones:*',
    'budgets:*',
    'documents:*',
    'evaluations:*',
    'challenges:*',
    'prototypes:*',
    'research:*',
    'analytics:*',
    'settings:*',
    'audit:read',
    'ai:*',
  ],
};

export function getPermissionsForRole(role: Role): Permission[] {
  return rolePermissions[role] || [];
}

export function hasPermission(role: Role, permission: Permission): boolean {
  const permissions = getPermissionsForRole(role);
  if (permissions.includes('users:*') || permissions.includes('projects:*')) return true;
  return permissions.includes(permission);
}

export function canAccessResource(role: Role, resource: string, action: string): boolean {
  const permission = `${resource}:${action}` as Permission;
  const wildcardPermission = `${resource}:*` as Permission;
  return hasPermission(role, permission) || hasPermission(role, wildcardPermission);
}