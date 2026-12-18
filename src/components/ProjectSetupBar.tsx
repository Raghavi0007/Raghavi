import React, { useEffect, useState } from 'react';
import { Split } from 'lucide-react';
import { ProjectDomain } from '../types/project';

interface ProjectSetupBarProps {
  initialTitle: string;
  initialMemberCount: number;
  initialDurationWeeks: number;
  initialDomain: ProjectDomain;
  onGenerate: (params: {
    title: string;
    memberCount: number;
    durationWeeks: number;
    domain: ProjectDomain;
  }) => void;
}

export const ProjectSetupBar: React.FC<ProjectSetupBarProps> = ({
  initialTitle,
  initialMemberCount,
  initialDurationWeeks,
  initialDomain,
  onGenerate,
}) => {
  const [title, setTitle] = useState(initialTitle);
  const [memberCount, setMemberCount] = useState(initialMemberCount);
  const [durationWeeks, setDurationWeeks] = useState(initialDurationWeeks);
  const [domain, setDomain] = useState<ProjectDomain>(initialDomain);
  const [error, setError] = useState('');

  useEffect(() => {
    setTitle(initialTitle);
    setMemberCount(initialMemberCount);
    setDurationWeeks(initialDurationWeeks);
    setDomain(initialDomain);
    setError('');
  }, [initialTitle, initialMemberCount, initialDurationWeeks, initialDomain]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      setError('Enter a project title to generate tasks, roles, and milestones.');
      return;
    }
    if (memberCount < 2 || memberCount > 12) {
      setError('Team member count must be between 2 and 12.');
      return;
    }
    setError('');
    onGenerate({
      title: trimmed,
      memberCount,
      durationWeeks,
      domain,
    });
  };

  return (
    <section className="no-print rounded-lg border border-slate-200 bg-white p-5">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
          <div className="md:col-span-5">
            <label htmlFor="project-title" className="block text-xs font-medium text-slate-700">
              Project Title
            </label>
            <input
              id="project-title"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (error) setError('');
              }}
              placeholder="e.g., Campus Ride-Share App or Market Research Study"
              className="mt-1.5 h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="member-count" className="block text-xs font-medium text-slate-700">
              Team Members
            </label>
            <div className="mt-1.5 flex h-10 items-center rounded-md border border-slate-300 bg-white">
              <button
                type="button"
                onClick={() => setMemberCount((c) => Math.max(2, c - 1))}
                aria-label="Decrease team members"
                className="flex h-full w-10 items-center justify-center border-r border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              >
                -
              </button>
              <input
                id="member-count"
                type="number"
                min={2}
                max={12}
                value={memberCount}
                onChange={(e) => {
                  const val = parseInt(e.target.value, 10);
                  if (!Number.isNaN(val)) {
                    setMemberCount(Math.max(2, Math.min(12, val)));
                  }
                }}
                className="h-full w-full bg-transparent text-center font-mono text-sm font-medium tabular-nums text-slate-900 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setMemberCount((c) => Math.min(12, c + 1))}
                aria-label="Increase team members"
                className="flex h-full w-10 items-center justify-center border-l border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              >
                +
              </button>
            </div>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="duration-weeks" className="block text-xs font-medium text-slate-700">
              Timeline (Weeks)
            </label>
            <input
              id="duration-weeks"
              type="number"
              min={2}
              max={24}
              value={durationWeeks}
              onChange={(e) => {
                const val = parseInt(e.target.value, 10);
                if (!Number.isNaN(val)) {
                  setDurationWeeks(Math.max(2, Math.min(24, val)));
                }
              }}
              className="mt-1.5 h-10 w-full rounded-md border border-slate-300 bg-white px-3 font-mono text-sm tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
            />
          </div>

          <div className="md:col-span-3">
            <label htmlFor="project-domain" className="block text-xs font-medium text-slate-700">
              Project Track
            </label>
            <select
              id="project-domain"
              value={domain}
              onChange={(e) => setDomain(e.target.value as ProjectDomain)}
              className="mt-1.5 h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
            >
              <option value="auto">Auto-detect from title</option>
              <option value="software">Software & Digital Product</option>
              <option value="research">Research & Academic Study</option>
              <option value="engineering">Hardware & Engineering</option>
              <option value="design">Design & Creative Campaign</option>
              <option value="event">Event & Operations</option>
              <option value="general">Cross-Functional Project</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="text-xs text-slate-500">
            {error ? (
              <span className="font-medium text-red-600">{error}</span>
            ) : (
              'Generates balanced task assignments, distinct team roles, 4 milestone phases, and project requirements.'
            )}
          </p>
          <button
            type="submit"
            className="inline-flex h-10 items-center gap-2 rounded-md bg-blue-600 px-4 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0"
          >
            <Split className="h-4 w-4" aria-hidden="true" />
            <span>Split Project Fairly</span>
          </button>
        </div>
      </form>
    </section>
  );
};
