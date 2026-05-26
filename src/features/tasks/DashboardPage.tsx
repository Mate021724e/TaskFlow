import { useTasks } from '@/features/tasks/useTasks';
import { useProjects } from '@/features/projects/useProjects';
import { Spinner } from '@/shared/ui';
import { PRIORITY_COLORS, PRIORITY_LABELS, isOverdue } from '@/shared/utils';
import type { Priority } from '@/shared/types';

export default function DashboardPage() {
  const { data: tasks = [], isLoading } = useTasks();
  const { data: projects = [] } = useProjects();
  if (isLoading) return <div className="flex justify-center py-20"><Spinner size="lg" /></div>;

  const total = tasks.length;
  const done = tasks.filter(t => t.status === 'done').length;
  const inProg = tasks.filter(t => t.status === 'in_progress').length;
  const overdue = tasks.filter(t => isOverdue(t.dueDate) && t.status !== 'done').length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  const byPrio = (['urgent', 'high', 'medium', 'low'] as Priority[]).map(p => ({
    p, count: tasks.filter(t => t.priority === p).length,
  }));

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      <div className="px-6 py-4 border-b bg-white">
        <h1 className="text-xl font-bold text-gray-900">Дашборд</h1>
        <p className="text-sm text-gray-500">Загальна статистика</p>
      </div>
      <div className="p-6 flex flex-col gap-6">
        {/* KPI */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[['', String(total), 'Всього задач', 'blue'], ['', String(done), 'Виконано', 'green'], ['', String(inProg), 'В процесі', 'yellow'], ['', String(overdue), 'Протерміновано', 'red']].map(([icon, val, label, c]) => (
            <div key={label} className={`rounded-xl border p-4 bg-${c}-50 border-${c}-100`}>
              <div className="text-2xl mb-1">{icon}</div>
              <div className="text-2xl font-bold text-gray-900">{val}</div>
              <div className="text-sm text-gray-500">{label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Progress */}
          <div className="bg-white rounded-xl border p-5">
            <h2 className="font-semibold text-gray-800 mb-4">Загальний прогрес</h2>
            <div className="flex items-end gap-3 mb-3">
              <span className="text-4xl font-bold text-gray-900">{pct}%</span>
              <span className="text-sm text-gray-500 mb-1">задач виконано</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-3">
              <div className="bg-green-500 h-3 rounded-full transition-all" style={{ width: `${pct}%` }} />
            </div>
            <div className="flex justify-between text-xs text-gray-400 mt-2">
              <span>{done} виконано</span><span>{total - done} залишилось</span>
            </div>
          </div>

          {/* Priority */}
          <div className="bg-white rounded-xl border p-5">
            <h2 className="font-semibold text-gray-800 mb-4">За пріоритетом</h2>
            <div className="flex flex-col gap-3">
              {byPrio.filter(x => x.count > 0).map(({ p, count }) => (
                <div key={p}>
                  <div className="flex justify-between text-sm mb-1">
                    <span style={{ color: PRIORITY_COLORS[p] }} className="font-medium">{PRIORITY_LABELS[p]}</span>
                    <span className="text-gray-500">{count}</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div className="h-2 rounded-full" style={{ width: `${(count / total) * 100}%`, backgroundColor: PRIORITY_COLORS[p] }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Projects */}
        {projects.length > 0 && (
          <div className="bg-white rounded-xl border p-5">
            <h2 className="font-semibold text-gray-800 mb-4">Прогрес за проектами</h2>
            <div className="flex flex-col gap-4">
              {projects.map(proj => {
                const pt = tasks.filter(t => t.projectId === proj.id);
                const pd = pt.filter(t => t.status === 'done').length;
                const pp = pt.length ? Math.round((pd / pt.length) * 100) : 0;
                return (
                  <div key={proj.id}>
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full" style={{ backgroundColor: proj.color }} />
                        <span className="text-sm font-medium">{proj.name}</span>
                      </div>
                      <span className="text-sm text-gray-500">{pd}/{pt.length}</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div className="h-2 rounded-full" style={{ width: `${pp}%`, backgroundColor: proj.color }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
