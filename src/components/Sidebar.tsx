import React from 'react';
import { FolderPlus, Layers, Trash2 } from 'lucide-react';
import { ProjectDomain, ProjectPlan } from '../types/project';
import { DOMAIN_LABELS } from '../utils/splitterEngine';

export interface SamplePreset {
  title: string;
  memberCount: number;
  durationWeeks: number;
  domain: ProjectDomain;
}

export const SAMPLE_PRESETS: SamplePreset[] = [
  {
    title: 'Group Project Task Splitter',
    memberCount: 4,
    durationWeeks: 6,
    domain: 'software',
  },
  {
    title: 'Solar Microgrid Campus Prototype',
    memberCount: 5,
    durationWeeks: 10,
    domain: 'engineering',
  },
  {
    title: 'Urban Transit Equity Research Study',
    memberCount: 3,
    durationWeeks: 8,
    domain: 'research',
  },
  {
    title: 'Annual Student Innovation Summit',
    memberCount: 6,
    durationWeeks: 8,
    domain: 'event',
  },
];

interface SidebarProps {
  plans: ProjectPlan[];
  activePlanId: string;
  onSelectPlan: (id: string) => void;
  onDeletePlan: (id: string) => void;
  onNewProject: () => void;
  onLoadPreset: (preset: SamplePreset) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  plans,
  activePlanId,
  onSelectPlan,
  onDeletePlan,
  onNewProject,
  onLoadPreset,
  mobileOpen,
  onCloseMobile,
}) => {
  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/30 lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}
      <aside
        className={`no-print fixed inset-y-0 left-0 z-40 flex w-[264px] shrink-0 flex-col border-r border-slate-200 bg-white transition-transform duration-200 lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5">
          <div className="flex items-center gap-2.5">
            <Layers className="h-5 w-5 text-blue-600" aria-hidden="true" />
            <span className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
              EquiSplit
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              onNewProject();
              onCloseMobile();
            }}
            title="Start new project split"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <FolderPlus className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">New Project</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-5 space-y-7">
          <section>
            <div className="mb-2.5 flex items-center justify-between px-1">
              <h2 className="text-xs font-semibold text-slate-500">Saved Projects</h2>
              <span className="font-mono text-xs tabular-nums text-slate-400">{plans.length}</span>
            </div>

            {plans.length === 0 ? (
              <p className="px-1 text-xs text-slate-500">No saved projects yet.</p>
            ) : (
              <ul className="space-y-1">
                {plans.map((plan) => {
                  const isActive = plan.id === activePlanId;
                  return (
                    <li key={plan.id} className="group relative flex items-center">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectPlan(plan.id);
                          onCloseMobile();
                        }}
                        className={`w-full rounded-md px-2.5 py-2 pr-8 text-left transition-colors ${
                          isActive
                            ? 'bg-blue-50 text-blue-900 font-medium'
                            : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                        <div className="truncate text-sm">{plan.title}</div>
                        <div className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                          <span className="font-mono tabular-nums">{plan.memberCount} members</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{plan.durationWeeks}w</span>
                        </div>
                      </button>
                      {plans.length > 1 && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeletePlan(plan.id);
                          }}
                          title={`Delete ${plan.title}`}
                          className="absolute right-1.5 inline-flex h-7 w-7 items-center justify-center rounded text-slate-400 opacity-0 transition-opacity hover:bg-white hover:text-red-600 group-hover:opacity-100 focus:opacity-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span className="sr-only">Delete {plan.title}</span>
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          <section className="border-t border-slate-200 pt-5">
            <h2 className="mb-2.5 px-1 text-xs font-semibold text-slate-500">Quick Templates</h2>
            <ul className="space-y-1">
              {SAMPLE_PRESETS.map((preset) => (
                <li key={preset.title}>
                  <button
                    type="button"
                    onClick={() => {
                      onLoadPreset(preset);
                      onCloseMobile();
                    }}
                    className="w-full rounded-md px-2.5 py-2 text-left text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
                  >
                    <div className="truncate text-sm font-medium">{preset.title}</div>
                    <div className="mt-0.5 text-xs text-slate-500">
                      {DOMAIN_LABELS[preset.domain === 'auto' ? 'general' : preset.domain]} ·{' '}
                      <span className="font-mono tabular-nums">{preset.memberCount}</span> members
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </aside>
    </>
  );
};
