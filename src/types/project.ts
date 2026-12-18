export type ProjectDomain =
  | 'auto'
  | 'software'
  | 'research'
  | 'design'
  | 'engineering'
  | 'event'
  | 'general';

export type ResolvedDomain = Exclude<ProjectDomain, 'auto'>;

export type TaskStatus = 'todo' | 'in_progress' | 'done';

export type TaskPriority = 'high' | 'medium' | 'low';

export interface TeamMember {
  id: string;
  name: string;
  roleTitle: string;
  roleFocus: string;
  capacityWeight: number; // 1.0 = full capacity, 0.5 = half, etc.
}

export interface ProjectMilestone {
  id: string;
  phaseNumber: number;
  title: string;
  weekRange: string;
  leadMemberId: string;
  deliverables: string[];
}

export interface ProjectTask {
  id: string;
  title: string;
  description: string;
  category: string;
  effortHours: number;
  priority: TaskPriority;
  status: TaskStatus;
  milestoneId: string;
  assigneeId: string;
}

export interface ProjectRequirement {
  id: string;
  code: string;
  group: 'Functional' | 'Non-Functional' | 'Team & Governance' | 'Deliverables';
  title: string;
  specification: string;
  priority: 'Must Have' | 'Should Have';
}

export interface ProjectPlan {
  id: string;
  title: string;
  domain: ProjectDomain;
  resolvedDomain: ResolvedDomain;
  memberCount: number;
  durationWeeks: number;
  createdAt: string;
  updatedAt: string;
  members: TeamMember[];
  milestones: ProjectMilestone[];
  tasks: ProjectTask[];
  requirements: ProjectRequirement[];
}

export interface WorkloadStat {
  memberId: string;
  memberName: string;
  roleTitle: string;
  taskCount: number;
  completedCount: number;
  totalHours: number;
  targetHours: number;
  deltaHours: number;
}
