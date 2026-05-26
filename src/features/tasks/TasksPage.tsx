import { useTasks } from './useTasks';
import { useProjects, useTags } from '@/features/projects/useProjects';
import { useFilteredTasks } from './useFilteredTasks';
import { useAppDispatch, useAppSelector } from '@/app/store';
import { openModal } from './uiSlice';
import TaskCard from './TaskCard';
import TaskFilters from './TaskFilters';
import TaskModals from './TaskModals';
import { Button, EmptyState, Spinner } from '@/shared/ui';
import type { ReactNode } from 'react';

export default function TasksPage() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector(s => s.ui.filters);
  const sort = useAppSelector(s => s.ui.sort);
  const { data: tasks = [], isLoading } = useTasks();
  const { data: projects = [] } = useProjects();
  const { data: tags = [] } = useTags();
  const filtered = useFilteredTasks(tasks, filters, sort);

  const todo = filtered.filter(t => t.status === 'todo');
  const inProgress = filtered.filter(t => t.status === 'in_progress');
  const done = filtered.filter(t => t.status === 'done');

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-6 py-4 border-b bg-white">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Задачі</h1>
          <p className="text-sm text-gray-500">{filtered.length} із {tasks.length} задач</p>
        </div>
        <Button onClick={() => dispatch(openModal({ type: 'create' }))}>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Нова задача
        </Button>
      </div>

      <TaskFilters projects={projects} tags={tags} />

      <div className="flex-1 overflow-y-auto p-6">
        {isLoading ? (
          <div className="flex justify-center py-20"><Spinner size="lg" /></div>
        ) : filtered.length === 0 ? (
          <EmptyState title="Задач не знайдено" description="Змініть фільтри або створіть нову задачу"
            action={<Button onClick={() => dispatch(openModal({ type: 'create' }))}>Створити задачу</Button>} />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Column title="До виконання" count={todo.length} accent="gray">
              {todo.map(t => <TaskCard key={t.id} task={t} projects={projects} tags={tags} />)}
            </Column>
            <Column title="В процесі" count={inProgress.length} accent="blue">
              {inProgress.map(t => <TaskCard key={t.id} task={t} projects={projects} tags={tags} />)}
            </Column>
            <Column title="Виконано" count={done.length} accent="green">
              {done.map(t => <TaskCard key={t.id} task={t} projects={projects} tags={tags} />)}
            </Column>
          </div>
        )}
      </div>

      <TaskModals projects={projects} tags={tags} />
    </div>
  );
}

function Column({ title, count, accent, children }: { title: string; count: number; accent: string; children: ReactNode }) {
  const colors: Record<string, string> = { gray: 'bg-gray-100 text-gray-600', blue: 'bg-blue-100 text-blue-700', green: 'bg-green-100 text-green-700' };
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <h2 className="font-semibold text-gray-800 text-sm">{title}</h2>
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${colors[accent]}`}>{count}</span>
      </div>
      <div className="flex flex-col gap-2">{children}</div>
    </div>
  );
}
