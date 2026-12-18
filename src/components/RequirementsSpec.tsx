import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { ProjectPlan } from '../types/project';
import { DOMAIN_LABELS } from '../utils/splitterEngine';

interface RequirementsSpecProps {
  plan: ProjectPlan;
}

const SPLITTER_CORE_REQUIREMENTS = [
  {
    code: 'SYS-01',
    area: 'Core Inputs',
    requirement:
      'Project Title (text), Team Member Count (integer 2–12), optional Timeline in weeks (2–24), and optional Project Category / Track.',
  },
  {
    code: 'SYS-02',
    area: 'Fair Task Division Engine',
    requirement:
      'Weighted Longest-Processing-Time-First (LPT) algorithm that assigns tasks by effort hours and capacity weights so workload spread between teammates stays minimal.',
  },
  {
    code: 'SYS-03',
    area: 'Dynamic Role Assignment',
    requirement:
      'Scales and assigns distinct, non-overlapping roles (Lead, Execution, QA, Documentation, etc.) to match the exact team member count.',
  },
  {
    code: 'SYS-04',
    area: 'Milestone Phasing',
    requirement:
      'Splits the project timeline into 4 sequential milestone gates with rotating Milestone Leads, week ranges, and concrete deliverable checklists.',
  },
  {
    code: 'SYS-05',
    area: 'Manual Overrides & Custom Tasks',
    requirement:
      'Supports renaming members, adjusting availability weights (0.5x–1.25x), manually reassigning tasks, editing effort hours, adding custom tasks, and one-click rebalancing.',
  },
  {
    code: 'SYS-06',
    area: 'Persistence & Portable Export',
    requirement:
      'Saves multiple project plans locally in browser storage and exports the full task, role, milestone, and requirement plan to Markdown, CSV, or Print.',
  },
];

export const RequirementsSpec: React.FC<RequirementsSpecProps> = ({ plan }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyRequirements = async () => {
    const text = [
      `# Project Requirements: ${plan.title}`,
      `Category: ${DOMAIN_LABELS[plan.resolvedDomain]} | Team: ${plan.memberCount} members | Timeline: ${plan.durationWeeks} weeks`,
      ``,
      `## Project-Specific Requirements`,
      ...plan.requirements.map(
        (r) => `- [${r.code}] (${r.group} · ${r.priority}) ${r.title}: ${r.specification}`
      ),
      ``,
      `## Group Project Task Splitter — Application Requirements`,
      ...SPLITTER_CORE_REQUIREMENTS.map(
        (item) => `- [${item.code}] ${item.area}: ${item.requirement}`
      ),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Requirements Specification for “{plan.title}”
            </h2>
            <p className="text-xs text-slate-500">
              {DOMAIN_LABELS[plan.resolvedDomain]} · {plan.memberCount} team members ·{' '}
              <span className="font-mono tabular-nums">{plan.durationWeeks}</span> weeks
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyRequirements}
            className="no-print inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap shrink-0"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                <span>Copied Requirements</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy Requirements</span>
              </>
            )}
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-500">
                <th className="w-24 px-5 py-2.5">ID</th>
                <th className="w-40 px-4 py-2.5">Category</th>
                <th className="px-4 py-2.5">Requirement & Acceptance Scope</th>
                <th className="w-28 px-5 py-2.5 text-right">Priority</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {plan.requirements.map((req) => (
                <tr key={req.id} className="hover:bg-slate-50/60">
                  <td className="px-5 py-3 align-top font-mono text-xs font-medium tabular-nums text-slate-600">
                    {req.code}
                  </td>
                  <td className="px-4 py-3 align-top text-xs font-medium text-slate-700">
                    {req.group}
                  </td>
                  <td className="px-4 py-3 align-top">
                    <div className="font-medium text-slate-900">{req.title}</div>
                    <div className="mt-0.5 text-xs leading-relaxed text-slate-600">
                      {req.specification}
                    </div>
                  </td>
                  <td className="px-5 py-3 text-right align-top text-xs font-medium whitespace-nowrap">
                    <span
                      className={
                        req.priority === 'Must Have' ? 'text-blue-700' : 'text-slate-600'
                      }
                    >
                      {req.priority}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-base font-semibold text-slate-900">
            Group Project Task Splitter — Core System Requirements
          </h2>
          <p className="text-xs text-slate-500">
            Baseline functional and architectural requirements required to build and operate a fair project splitter.
          </p>
        </div>

        <div className="divide-y divide-slate-200">
          {SPLITTER_CORE_REQUIREMENTS.map((item) => (
            <div key={item.code} className="grid grid-cols-1 gap-2 px-5 py-3.5 md:grid-cols-12">
              <div className="md:col-span-2 font-mono text-xs font-medium tabular-nums text-slate-500">
                {item.code}
              </div>
              <div className="md:col-span-3 text-sm font-medium text-slate-900">
                {item.area}
              </div>
              <div className="md:col-span-7 text-sm text-slate-600">
                {item.requirement}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
