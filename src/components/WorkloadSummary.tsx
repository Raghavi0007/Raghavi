import React from 'react';
import { Scale } from 'lucide-react';
import { ProjectPlan } from '../types/project';
import { calculateWorkloadStats } from '../utils/splitterEngine';

interface WorkloadSummaryProps {
  plan: ProjectPlan;
  onUpdateMemberName: (memberId: string, name: string) => void;
  onUpdateMemberWeight: (memberId: string, weight: number) => void;
  onRebalance: () => void;
}

export const WorkloadSummary: React.FC<WorkloadSummaryProps> = ({
  plan,
  onUpdateMemberName,
  onUpdateMemberWeight,
  onRebalance,
}) => {
  const { stats, totalHours, avgHours, spreadHours } = calculateWorkloadStats(plan);
  const completedTasks = plan.tasks.filter((t) => t.status === 'done').length;
  const maxHours = Math.max(1, ...stats.map((s) => s.totalHours));
  const balanceLabel =
    spreadHours <= 2 ? 'Balanced' : spreadHours <= 5 ? 'Minor Variance' : 'Rebalance Suggested';

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-lg border border-slate-200 bg-white px-4 py-3.5">
          <div className="text-xs font-medium text-slate-500">Total Effort</div>
          <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-slate-900">
            {totalHours} hrs
          </div>
          <div className="mt-0.5 text-xs text-slate-500">
            Avg <span className="font-mono tabular-nums">{avgHours}h</span> per member
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white px-4 py-3.5">
          <div className="text-xs font-medium text-slate-500">Tasks Divided</div>
          <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-slate-900">
            {plan.tasks.length}
          </div>
          <div className="mt-0.5 text-xs text-slate-500">
            <span className="font-mono tabular-nums">{completedTasks}</span> completed
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white px-4 py-3.5">
          <div className="text-xs font-medium text-slate-500">Team Roles</div>
          <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-slate-900">
            {plan.members.length}
          </div>
          <div className="mt-0.5 text-xs text-slate-500">
            Across <span className="font-mono tabular-nums">{plan.milestones.length}</span> phases
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white px-4 py-3.5">
          <div className="text-xs font-medium text-slate-500">Workload Spread</div>
          <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-slate-900">
            {spreadHours} hrs
          </div>
          <div
            className={`mt-0.5 text-xs font-medium ${
              spreadHours <= 2
                ? 'text-emerald-700'
                : spreadHours <= 5
                ? 'text-amber-700'
                : 'text-red-700'
            }`}
          >
            {balanceLabel}
          </div>
        </div>
      </div>

      <section className="rounded-lg border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Team Roles & Fair Workload Distribution
            </h2>
            <p className="text-xs text-slate-500">
              Rename teammates or adjust availability weights, then rebalance to equalize hours.
            </p>
          </div>
          <button
            type="button"
            onClick={onRebalance}
            className="no-print inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap shrink-0"
          >
            <Scale className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
            <span>Rebalance Fairly</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-500">
                <th className="px-5 py-2.5">Member</th>
                <th className="px-4 py-2.5">Assigned Role & Focus</th>
                <th className="px-4 py-2.5">Capacity</th>
                <th className="px-4 py-2.5 text-right">Tasks</th>
                <th className="px-4 py-2.5 text-right">Assigned</th>
                <th className="px-4 py-2.5 text-right">Target</th>
                <th className="w-40 px-5 py-2.5">Load Share</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {stats.map((row) => {
                const member = plan.members.find((m) => m.id === row.memberId);
                if (!member) return null;
                const barPercent = Math.min(100, Math.round((row.totalHours / maxHours) * 100));
                const deltaSign = row.deltaHours > 0 ? '+' : '';
                return (
                  <tr key={row.memberId} className="hover:bg-slate-50/60">
                    <td className="px-5 py-3 align-top">
                      <input
                        type="text"
                        value={member.name}
                        onChange={(e) => onUpdateMemberName(member.id, e.target.value)}
                        aria-label={`Name for ${member.roleTitle}`}
                        className="w-36 rounded border border-transparent bg-transparent px-1.5 py-0.5 text-sm font-medium text-slate-900 hover:border-slate-300 focus:border-blue-600 focus:bg-white focus:outline-none"
                      />
                    </td>
                    <td className="px-4 py-3 align-top">
                      <div className="font-medium text-slate-900">{member.roleTitle}</div>
                      <div className="mt-0.5 text-xs text-slate-500">{member.roleFocus}</div>
                    </td>
                    <td className="px-4 py-3 align-top">
                      <select
                        value={member.capacityWeight}
                        onChange={(e) =>
                          onUpdateMemberWeight(member.id, parseFloat(e.target.value))
                        }
                        aria-label={`Capacity weight for ${member.name}`}
                        className="rounded border border-slate-200 bg-white px-2 py-1 font-mono text-xs tabular-nums text-slate-700 focus:border-blue-600 focus:outline-none"
                      >
                        <option value={0.5}>0.5x</option>
                        <option value={0.75}>0.75x</option>
                        <option value={1.0}>1.0x</option>
                        <option value={1.25}>1.25x</option>
                      </select>
                    </td>
                    <td className="px-4 py-3 text-right align-top font-mono text-sm tabular-nums text-slate-700">
                      {row.taskCount}
                    </td>
                    <td className="px-4 py-3 text-right align-top font-mono text-sm font-semibold tabular-nums text-slate-900">
                      {row.totalHours}h
                    </td>
                    <td className="px-4 py-3 text-right align-top font-mono text-xs tabular-nums text-slate-500">
                      <div>{row.targetHours}h</div>
                      <div
                        className={
                          Math.abs(row.deltaHours) <= 1.5
                            ? 'text-emerald-700'
                            : 'text-amber-700'
                        }
                      >
                        {deltaSign}
                        {row.deltaHours}h
                      </div>
                    </td>
                    <td className="px-5 py-3 align-middle">
                      <div className="h-2 w-full overflow-hidden rounded-sm bg-slate-100">
                        <div
                          className="h-full bg-blue-600 transition-transform duration-200"
                          style={{ width: `${barPercent}%` }}
                        />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
