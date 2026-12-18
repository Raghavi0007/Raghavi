import React from 'react';
import { CalendarDays } from 'lucide-react';
import { ProjectMilestone, ProjectTask, TeamMember } from '../types/project';

interface MilestonesTimelineProps {
  milestones: ProjectMilestone[];
  tasks: ProjectTask[];
  members: TeamMember[];
  onChangeMilestoneLead: (milestoneId: string, leadMemberId: string) => void;
}

export const MilestonesTimeline: React.FC<MilestonesTimelineProps> = ({
  milestones,
  tasks,
  members,
  onChangeMilestoneLead,
}) => {
  return (
    <section className="rounded-lg border border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-5 py-3.5">
        <h2 className="text-base font-semibold text-slate-900">Phased Milestone Schedule</h2>
        <p className="text-xs text-slate-500">
          Each phase rotates milestone leadership across team members and tracks linked task hours.
        </p>
      </div>

      <div className="divide-y divide-slate-200">
        {milestones.map((ms) => {
          const phaseTasks = tasks.filter((t) => t.milestoneId === ms.id);
          const phaseHours = phaseTasks.reduce((sum, t) => sum + t.effortHours, 0);
          const doneCount = phaseTasks.filter((t) => t.status === 'done').length;
          const progressPct =
            phaseTasks.length > 0 ? Math.round((doneCount / phaseTasks.length) * 100) : 0;

          return (
            <div key={ms.id} className="px-5 py-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                    <CalendarDays className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                    <span className="font-mono tabular-nums">Phase 0{ms.phaseNumber}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{ms.weekRange}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {phaseTasks.length} tasks ({phaseHours}h)
                    </span>
                  </div>
                  <h3 className="mt-1 text-base font-semibold text-slate-900">{ms.title}</h3>
                </div>

                <div className="flex items-center gap-3">
                  <label
                    htmlFor={`lead-${ms.id}`}
                    className="text-xs font-medium text-slate-500 whitespace-nowrap"
                  >
                    Milestone Lead
                  </label>
                  <select
                    id={`lead-${ms.id}`}
                    value={ms.leadMemberId}
                    onChange={(e) => onChangeMilestoneLead(ms.id, e.target.value)}
                    className="h-8 rounded-md border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-800 focus:border-blue-600 focus:outline-none"
                  >
                    {members.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name} ({m.roleTitle.split('&')[0].trim()})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <div className="text-xs font-medium text-slate-500 mb-1.5">
                    Key Deliverables & Exit Gate
                  </div>
                  <ul className="space-y-1.5 text-sm text-slate-700">
                    {ms.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-4 flex flex-col justify-end">
                  <div className="flex items-center justify-between text-xs text-slate-600">
                    <span>Phase Completion</span>
                    <span className="font-mono font-medium tabular-nums">
                      {doneCount}/{phaseTasks.length} tasks · {progressPct}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-sm bg-slate-100">
                    <div
                      className="h-full bg-emerald-600 transition-transform duration-200"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
