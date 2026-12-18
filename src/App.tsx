import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Download, Menu, Printer } from 'lucide-react';
import { MilestonesTimeline } from './components/MilestonesTimeline';
import { ProjectSetupBar } from './components/ProjectSetupBar';
import { RequirementsSpec } from './components/RequirementsSpec';
import { SAMPLE_PRESETS, SamplePreset, Sidebar } from './components/Sidebar';
import { TaskBoard } from './components/TaskBoard';
import { WorkloadSummary } from './components/WorkloadSummary';
import { ProjectDomain, ProjectPlan, TaskPriority, TaskStatus } from './types/project';
import {
  DOMAIN_LABELS,
  exportPlanAsCSV,
  exportPlanAsMarkdown,
  generateProjectPlan,
  rebalanceTasks,
} from './utils/splitterEngine';

const STORAGE_KEY = 'equisplit.project.plans.v1';
const ACTIVE_ID_KEY = 'equisplit.active.plan.v1';

type WorkspaceTab = 'tasks' | 'milestones' | 'requirements';

function createInitialPlans(): ProjectPlan[] {
  const defaultPreset = SAMPLE_PRESETS[0];
  return [
    generateProjectPlan({
      id: 'plan-default-1',
      title: defaultPreset.title,
      memberCount: defaultPreset.memberCount,
      durationWeeks: defaultPreset.durationWeeks,
      domain: defaultPreset.domain,
    }),
  ];
}

function loadPlansFromStorage(): ProjectPlan[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialPlans();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return createInitialPlans();
  } catch {
    return createInitialPlans();
  }
}

export default function App() {
  const [plans, setPlans] = useState<ProjectPlan[]>(() => loadPlansFromStorage());
  const [activePlanId, setActivePlanId] = useState<string>(() => {
    try {
      const savedId = localStorage.getItem(ACTIVE_ID_KEY);
      if (savedId) return savedId;
    } catch {
      // ignore storage errors
    }
    return 'plan-default-1';
  });

  const [activeTab, setActiveTab] = useState<WorkspaceTab>('tasks');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [copiedMarkdown, setCopiedMarkdown] = useState(false);

  const activePlan = useMemo(() => {
    return plans.find((p) => p.id === activePlanId) || plans[0];
  }, [plans, activePlanId]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(plans));
      if (activePlan) {
        localStorage.setItem(ACTIVE_ID_KEY, activePlan.id);
      }
    } catch {
      // ignore quota errors
    }
  }, [plans, activePlan]);

  const updateActivePlan = (updater: (plan: ProjectPlan) => ProjectPlan) => {
    if (!activePlan) return;
    setPlans((prev) =>
      prev.map((plan) =>
        plan.id === activePlan.id
          ? { ...updater(plan), updatedAt: new Date().toISOString() }
          : plan
      )
    );
  };

  const handleGenerateSplit = (params: {
    title: string;
    memberCount: number;
    durationWeeks: number;
    domain: ProjectDomain;
  }) => {
    const newPlan = generateProjectPlan({
      id: activePlan?.id,
      title: params.title,
      memberCount: params.memberCount,
      durationWeeks: params.durationWeeks,
      domain: params.domain,
      existingMembers: activePlan?.members,
    });

    setPlans((prev) =>
      prev.some((p) => p.id === newPlan.id)
        ? prev.map((p) => (p.id === newPlan.id ? newPlan : p))
        : [newPlan, ...prev]
    );
    setActivePlanId(newPlan.id);
  };

  const handleNewProject = () => {
    const freshPlan = generateProjectPlan({
      title: 'New Group Project',
      memberCount: 4,
      durationWeeks: 6,
      domain: 'auto',
    });
    setPlans((prev) => [freshPlan, ...prev]);
    setActivePlanId(freshPlan.id);
    setActiveTab('tasks');
  };

  const handleLoadPreset = (preset: SamplePreset) => {
    const presetPlan = generateProjectPlan({
      title: preset.title,
      memberCount: preset.memberCount,
      durationWeeks: preset.durationWeeks,
      domain: preset.domain,
    });
    setPlans((prev) => [presetPlan, ...prev]);
    setActivePlanId(presetPlan.id);
  };

  const handleDeletePlan = (id: string) => {
    setPlans((prev) => {
      if (prev.length <= 1) return prev;
      const next = prev.filter((p) => p.id !== id);
      if (activePlanId === id && next[0]) {
        setActivePlanId(next[0].id);
      }
      return next;
    });
  };

  const handleUpdateMemberName = (memberId: string, name: string) => {
    updateActivePlan((plan) => ({
      ...plan,
      members: plan.members.map((m) => (m.id === memberId ? { ...m, name } : m)),
    }));
  };

  const handleUpdateMemberWeight = (memberId: string, weight: number) => {
    updateActivePlan((plan) => ({
      ...plan,
      members: plan.members.map((m) =>
        m.id === memberId ? { ...m, capacityWeight: weight } : m
      ),
    }));
  };

  const handleRebalance = () => {
    updateActivePlan((plan) => ({
      ...plan,
      tasks: rebalanceTasks(plan.tasks, plan.members, plan.resolvedDomain),
    }));
  };

  const handleChangeAssignee = (taskId: string, assigneeId: string) => {
    updateActivePlan((plan) => ({
      ...plan,
      tasks: plan.tasks.map((t) => (t.id === taskId ? { ...t, assigneeId } : t)),
    }));
  };

  const handleChangeStatus = (taskId: string, status: TaskStatus) => {
    updateActivePlan((plan) => ({
      ...plan,
      tasks: plan.tasks.map((t) => (t.id === taskId ? { ...t, status } : t)),
    }));
  };

  const handleChangeHours = (taskId: string, effortHours: number) => {
    updateActivePlan((plan) => ({
      ...plan,
      tasks: plan.tasks.map((t) => (t.id === taskId ? { ...t, effortHours } : t)),
    }));
  };

  const handleDeleteTask = (taskId: string) => {
    updateActivePlan((plan) => ({
      ...plan,
      tasks: plan.tasks.filter((t) => t.id !== taskId),
    }));
  };

  const handleAddTask = (taskData: {
    title: string;
    description: string;
    category: string;
    effortHours: number;
    priority: TaskPriority;
    milestoneId: string;
    assigneeId: string;
  }) => {
    updateActivePlan((plan) => ({
      ...plan,
      tasks: [
        ...plan.tasks,
        {
          id: `task-${Date.now()}`,
          title: taskData.title,
          description: taskData.description,
          category: taskData.category,
          effortHours: taskData.effortHours,
          priority: taskData.priority,
          status: 'todo',
          milestoneId: taskData.milestoneId,
          assigneeId: taskData.assigneeId,
        },
      ],
    }));
  };

  const handleChangeMilestoneLead = (milestoneId: string, leadMemberId: string) => {
    updateActivePlan((plan) => ({
      ...plan,
      milestones: plan.milestones.map((ms) =>
        ms.id === milestoneId ? { ...ms, leadMemberId } : ms
      ),
    }));
  };

  const handleCopyMarkdown = async () => {
    if (!activePlan) return;
    try {
      await navigator.clipboard.writeText(exportPlanAsMarkdown(activePlan));
      setCopiedMarkdown(true);
      setTimeout(() => setCopiedMarkdown(false), 2000);
    } catch {
      setCopiedMarkdown(false);
    }
  };

  const handleDownloadCSV = () => {
    if (!activePlan) return;
    const csv = exportPlanAsCSV(activePlan);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const slug = activePlan.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    link.href = url;
    link.setAttribute('download', `${slug || 'project-split'}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (!activePlan) {
    return null;
  }

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar
        plans={plans}
        activePlanId={activePlan.id}
        onSelectPlan={setActivePlanId}
        onDeletePlan={handleDeletePlan}
        onNewProject={handleNewProject}
        onLoadPreset={handleLoadPreset}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="no-print sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white px-5 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Open project sidebar"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 text-slate-700 hover:bg-slate-50 lg:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="flex min-w-0 items-center gap-2 text-sm">
              <span className="hidden text-slate-400 sm:inline">Projects</span>
              <span className="hidden text-slate-300 sm:inline" aria-hidden="true">
                /
              </span>
              <span className="truncate font-display font-semibold text-slate-900">
                {activePlan.title}
              </span>
              <span className="hidden text-slate-300 md:inline" aria-hidden="true">
                ·
              </span>
              <span className="hidden text-xs text-slate-500 md:inline whitespace-nowrap">
                {DOMAIN_LABELS[activePlan.resolvedDomain]}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleDownloadCSV}
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Export CSV</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap shrink-0"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print</span>
            </button>

            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="inline-flex h-9 items-center gap-1.5 rounded-md bg-slate-900 px-3.5 text-xs font-medium text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              {copiedMarkdown ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span>Copied Plan</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Markdown</span>
                </>
              )}
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1200px] flex-1 space-y-6 px-5 py-6 lg:px-8">
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 text-balance">
              Group Project Task Splitter
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Enter your project title and team member count to fairly divide tasks, assign clear
              roles, map milestone phases, and review project requirements.
            </p>
          </div>

          <ProjectSetupBar
            initialTitle={activePlan.title}
            initialMemberCount={activePlan.memberCount}
            initialDurationWeeks={activePlan.durationWeeks}
            initialDomain={activePlan.domain}
            onGenerate={handleGenerateSplit}
          />

          <div className="no-print flex items-center justify-between border-b border-slate-200">
            <nav className="flex items-center gap-6" aria-label="Workspace sections">
              {(
                [
                  { id: 'tasks', label: 'Tasks & Roles', count: activePlan.tasks.length },
                  { id: 'milestones', label: 'Milestones', count: activePlan.milestones.length },
                  {
                    id: 'requirements',
                    label: 'Requirements',
                    count: activePlan.requirements.length,
                  },
                ] as const
              ).map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`border-b-2 pb-3 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'border-blue-600 text-blue-600'
                        : 'border-transparent text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span className="ml-1.5 font-mono text-xs tabular-nums text-slate-400">
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>

          {activeTab === 'tasks' && (
            <div className="space-y-6">
              <WorkloadSummary
                plan={activePlan}
                onUpdateMemberName={handleUpdateMemberName}
                onUpdateMemberWeight={handleUpdateMemberWeight}
                onRebalance={handleRebalance}
              />
              <TaskBoard
                tasks={activePlan.tasks}
                members={activePlan.members}
                milestones={activePlan.milestones}
                onChangeAssignee={handleChangeAssignee}
                onChangeStatus={handleChangeStatus}
                onChangeHours={handleChangeHours}
                onDeleteTask={handleDeleteTask}
                onAddTask={handleAddTask}
              />
            </div>
          )}

          {activeTab === 'milestones' && (
            <MilestonesTimeline
              milestones={activePlan.milestones}
              tasks={activePlan.tasks}
              members={activePlan.members}
              onChangeMilestoneLead={handleChangeMilestoneLead}
            />
          )}

          {activeTab === 'requirements' && <RequirementsSpec plan={activePlan} />}
        </main>
      </div>
    </div>
  );
}
