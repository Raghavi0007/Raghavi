import React, { useMemo, useState } from 'react';
import { CheckCircle2, Circle, Clock, Plus, Search, Trash2 } from 'lucide-react';
import {
  ProjectMilestone,
  ProjectTask,
  TaskPriority,
  TaskStatus,
  TeamMember,
} from '../types/project';

interface TaskBoardProps {
  tasks: ProjectTask[];
  members: TeamMember[];
  milestones: ProjectMilestone[];
  onChangeAssignee: (taskId: string, assigneeId: string) => void;
  onChangeStatus: (taskId: string, status: TaskStatus) => void;
  onChangeHours: (taskId: string, hours: number) => void;
  onDeleteTask: (taskId: string) => void;
  onAddTask: (task: {
    title: string;
    description: string;
    category: string;
    effortHours: number;
    priority: TaskPriority;
    milestoneId: string;
    assigneeId: string;
  }) => void;
}

const STATUS_LABEL: Record<TaskStatus, string> = {
  todo: 'To Do',
  in_progress: 'In Progress',
  done: 'Done',
};

const NEXT_STATUS: Record<TaskStatus, TaskStatus> = {
  todo: 'in_progress',
  in_progress: 'done',
  done: 'todo',
};

export const TaskBoard: React.FC<TaskBoardProps> = ({
  tasks,
  members,
  milestones,
  onChangeAssignee,
  onChangeStatus,
  onChangeHours,
  onDeleteTask,
  onAddTask,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [memberFilter, setMemberFilter] = useState('all');
  const [phaseFilter, setPhaseFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState<'all' | TaskStatus>('all');
  const [showAddForm, setShowAddForm] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newCategory, setNewCategory] = useState('Execution');
  const [newHours, setNewHours] = useState(4);
  const [newPriority, setNewPriority] = useState<TaskPriority>('medium');
  const [newMilestoneId, setNewMilestoneId] = useState(milestones[0]?.id || 'ms-1');
  const [newAssigneeId, setNewAssigneeId] = useState(members[0]?.id || 'member-1');

  const milestoneMap = useMemo(
    () => new Map(milestones.map((m) => [m.id, m])),
    [milestones]
  );

  const filteredTasks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return tasks.filter((task) => {
      if (memberFilter !== 'all' && task.assigneeId !== memberFilter) return false;
      if (phaseFilter !== 'all' && task.milestoneId !== phaseFilter) return false;
      if (statusFilter !== 'all' && task.status !== statusFilter) return false;
      if (q) {
        const hay = `${task.title} ${task.description} ${task.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [tasks, memberFilter, phaseFilter, statusFilter, searchQuery]);

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddTask({
      title: newTitle.trim(),
      description: newDescription.trim() || 'Custom project deliverable.',
      category: newCategory.trim() || 'Execution',
      effortHours: Math.max(1, Math.min(40, newHours)),
      priority: newPriority,
      milestoneId: milestones.some((m) => m.id === newMilestoneId)
        ? newMilestoneId
        : milestones[0]?.id || 'ms-1',
      assigneeId: members.some((m) => m.id === newAssigneeId)
        ? newAssigneeId
        : members[0]?.id || 'member-1',
    });
    setNewTitle('');
    setNewDescription('');
    setNewHours(4);
    setShowAddForm(false);
  };

  return (
    <section className="rounded-lg border border-slate-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Task Division Matrix</h2>
          <p className="text-xs text-slate-500">
            Click a task status to update progress, or reassign any deliverable between team members.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddForm((prev) => !prev)}
          className="no-print inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{showAddForm ? 'Close Form' : 'Add Custom Task'}</span>
        </button>
      </div>

      {showAddForm && (
        <form
          onSubmit={handleCreateTask}
          className="no-print border-b border-slate-200 bg-slate-50/70 px-5 py-4 space-y-3"
        >
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
            <div className="md:col-span-5">
              <label htmlFor="new-task-title" className="block text-xs font-medium text-slate-700">
                Task Title
              </label>
              <input
                id="new-task-title"
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g., Implement CSV Export Module"
                className="mt-1 h-9 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div className="md:col-span-3">
              <label htmlFor="new-task-assignee" className="block text-xs font-medium text-slate-700">
                Assignee
              </label>
              <select
                id="new-task-assignee"
                value={newAssigneeId}
                onChange={(e) => setNewAssigneeId(e.target.value)}
                className="mt-1 h-9 w-full rounded-md border border-slate-300 bg-white px-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              >
                {members.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label htmlFor="new-task-phase" className="block text-xs font-medium text-slate-700">
                Phase
              </label>
              <select
                id="new-task-phase"
                value={newMilestoneId}
                onChange={(e) => setNewMilestoneId(e.target.value)}
                className="mt-1 h-9 w-full rounded-md border border-slate-300 bg-white px-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              >
                {milestones.map((ms) => (
                  <option key={ms.id} value={ms.id}>
                    Phase {ms.phaseNumber}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label htmlFor="new-task-hours" className="block text-xs font-medium text-slate-700">
                Effort (Hrs)
              </label>
              <input
                id="new-task-hours"
                type="number"
                min={1}
                max={40}
                value={newHours}
                onChange={(e) => setNewHours(parseInt(e.target.value, 10) || 1)}
                className="mt-1 h-9 w-full rounded-md border border-slate-300 bg-white px-2.5 font-mono text-sm tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end">
            <div className="md:col-span-6">
              <label htmlFor="new-task-desc" className="block text-xs font-medium text-slate-700">
                Description
              </label>
              <input
                id="new-task-desc"
                type="text"
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
                placeholder="Brief deliverable scope or acceptance note"
                className="mt-1 h-9 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label htmlFor="new-task-category" className="block text-xs font-medium text-slate-700">
                Category
              </label>
              <input
                id="new-task-category"
                type="text"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="mt-1 h-9 w-full rounded-md border border-slate-300 bg-white px-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label htmlFor="new-task-priority" className="block text-xs font-medium text-slate-700">
                Priority
              </label>
              <select
                id="new-task-priority"
                value={newPriority}
                onChange={(e) => setNewPriority(e.target.value as TaskPriority)}
                className="mt-1 h-9 w-full rounded-md border border-slate-300 bg-white px-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              >
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>

            <div className="md:col-span-2 flex justify-end">
              <button
                type="submit"
                className="h-9 w-full rounded-md bg-blue-600 px-3 text-xs font-medium text-white hover:bg-blue-700 whitespace-nowrap shrink-0"
              >
                Save Task
              </button>
            </div>
          </div>
        </form>
      )}

      <div className="no-print flex flex-wrap items-center gap-3 border-b border-slate-200 px-5 py-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search
            className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter tasks by title, category, or scope..."
            aria-label="Filter tasks"
            className="h-8 w-full rounded-md border border-slate-200 bg-slate-50 pl-8 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
          />
        </div>

        <select
          value={memberFilter}
          onChange={(e) => setMemberFilter(e.target.value)}
          aria-label="Filter by team member"
          className="h-8 rounded-md border border-slate-200 bg-white px-2.5 text-xs text-slate-700 focus:border-blue-600 focus:outline-none"
        >
          <option value="all">All Members</option>
          {members.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>

        <select
          value={phaseFilter}
          onChange={(e) => setPhaseFilter(e.target.value)}
          aria-label="Filter by milestone phase"
          className="h-8 rounded-md border border-slate-200 bg-white px-2.5 text-xs text-slate-700 focus:border-blue-600 focus:outline-none"
        >
          <option value="all">All Phases</option>
          {milestones.map((ms) => (
            <option key={ms.id} value={ms.id}>
              Phase {ms.phaseNumber} ({ms.weekRange})
            </option>
          ))}
        </select>

        <div className="flex items-center rounded-md bg-slate-100 p-0.5 text-xs">
          {(['all', 'todo', 'in_progress', 'done'] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`rounded px-2.5 py-1 font-medium transition-colors whitespace-nowrap shrink-0 ${
                statusFilter === status
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {status === 'all' ? 'All' : STATUS_LABEL[status]}
            </button>
          ))}
        </div>
      </div>

      {filteredTasks.length === 0 ? (
        <div className="px-5 py-12 text-center">
          <p className="text-sm font-medium text-slate-700">No tasks match the current filters.</p>
          <p className="mt-1 text-xs text-slate-500">
            Clear your search or filter selections, or add a new task above.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setMemberFilter('all');
              setPhaseFilter('all');
              setStatusFilter('all');
            }}
            className="mt-3 rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-500">
                <th className="w-32 px-5 py-2.5">Status</th>
                <th className="px-4 py-2.5">Task & Deliverable Scope</th>
                <th className="px-4 py-2.5">Milestone</th>
                <th className="px-4 py-2.5">Owner</th>
                <th className="w-24 px-4 py-2.5 text-right">Effort</th>
                <th className="no-print w-12 px-4 py-2.5 text-right">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredTasks.map((task) => {
                const ms = milestoneMap.get(task.milestoneId);
                return (
                  <tr key={task.id} className="hover:bg-slate-50/60">
                    <td className="px-5 py-3 align-top">
                      <button
                        type="button"
                        onClick={() => onChangeStatus(task.id, NEXT_STATUS[task.status])}
                        className={`inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap shrink-0 ${
                          task.status === 'done'
                            ? 'text-emerald-700'
                            : task.status === 'in_progress'
                            ? 'text-blue-700'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {task.status === 'done' ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                        ) : task.status === 'in_progress' ? (
                          <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                        ) : (
                          <Circle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        )}
                        <span>{STATUS_LABEL[task.status]}</span>
                      </button>
                    </td>

                    <td className="px-4 py-3 align-top">
                      <div
                        className={`font-medium ${
                          task.status === 'done' ? 'text-slate-400 line-through' : 'text-slate-900'
                        }`}
                      >
                        {task.title}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500">{task.description}</div>
                      <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                        <span>{task.category}</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={
                            task.priority === 'high'
                              ? 'font-medium text-amber-700'
                              : 'text-slate-500'
                          }
                        >
                          {task.priority === 'high'
                            ? 'High Priority'
                            : task.priority === 'medium'
                            ? 'Medium Priority'
                            : 'Low Priority'}
                        </span>
                      </div>
                    </td>

                    <td className="px-4 py-3 align-top text-xs text-slate-600 whitespace-nowrap">
                      <div className="font-medium text-slate-800">
                        Phase {ms?.phaseNumber ?? '-'}
                      </div>
                      <div className="font-mono tabular-nums text-slate-500">
                        {ms?.weekRange ?? ''}
                      </div>
                    </td>

                    <td className="px-4 py-3 align-top">
                      <select
                        value={task.assigneeId}
                        onChange={(e) => onChangeAssignee(task.id, e.target.value)}
                        aria-label={`Owner for ${task.title}`}
                        className="h-8 rounded border border-slate-200 bg-white px-2 text-xs font-medium text-slate-800 focus:border-blue-600 focus:outline-none"
                      >
                        {members.map((m) => (
                          <option key={m.id} value={m.id}>
                            {m.name}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="px-4 py-3 text-right align-top">
                      <div className="inline-flex items-center justify-end gap-1">
                        <input
                          type="number"
                          min={1}
                          max={40}
                          value={task.effortHours}
                          onChange={(e) => {
                            const val = parseInt(e.target.value, 10);
                            if (!Number.isNaN(val)) {
                              onChangeHours(task.id, Math.max(1, Math.min(40, val)));
                            }
                          }}
                          aria-label={`Effort hours for ${task.title}`}
                          className="w-12 rounded border border-transparent bg-transparent py-0.5 text-right font-mono text-sm font-medium tabular-nums text-slate-900 hover:border-slate-300 focus:border-blue-600 focus:bg-white focus:outline-none"
                        />
                        <span className="font-mono text-xs text-slate-500">h</span>
                      </div>
                    </td>

                    <td className="no-print px-4 py-3 text-right align-top">
                      <button
                        type="button"
                        onClick={() => onDeleteTask(task.id)}
                        title={`Delete ${task.title}`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded text-slate-400 hover:bg-slate-100 hover:text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span className="sr-only">Delete task</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};
