import { memo } from 'react';
import clsx from 'clsx';
import { Badge } from '@/shared/ui';
import { PRIORITY_BG, PRIORITY_LABELS, STATUS_COLORS, STATUS_LABELS, formatDate, isOverdue } from '@/shared/utils';
import { useAppDispatch } from '@/app/store';
import { openModal } from './uiSlice';
import { useUpdateTask } from './useTasks';
import type { Task, Project, Tag, TaskStatus } from '@/shared/types';

const NEXT: Record<TaskStatus, TaskStatus> = { todo: 'in_progress', in_progress: 'done', done: 'todo' };

const TaskCard = memo(({ task, projects, tags }: { task: Task; projects: Project[]; tags: Tag[] }) => {
  const dispatch = useAppDispatch();
  const update = useUpdateTask();
  const project = projects.find(p => p.id === task.projectId);
  const taskTags = tags.filter(t => task.tagIds.includes(t.id));
  const overdue = isOverdue(task.dueDate) && task.status !== 'done';

  return (
    <div
      className={clsx('bg-white rounded-xl border p-4 hover:shadow-md transition-all cursor-pointer group', task.status === 'done' ? 'opacity-75 border-gray-200' : 'border-gray-200 hover:border-blue-300')}
      onClick={() => dispatch(openModal({ type: 'edit', taskId: task.id }))}
    >
      <div className="flex items-start gap-3">
        {/* Status button */}
        <button
          type="button"
          onClick={e => { e.stopPropagation(); update.mutate({ id: task.id, data: { status: NEXT[task.status] } }); }}
          className={clsx('mt-0.5 w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-colors',
            task.status === 'done' ? 'bg-green-500 border-green-500' :
            task.status === 'in_progress' ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-blue-400'
          )}
        >
          {task.status === 'done' && <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
          {task.status === 'in_progress' && <div className="w-2 h-2 rounded-full bg-blue-500" />}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className={clsx('text-sm font-medium leading-5', task.status === 'done' ? 'line-through text-gray-400' : 'text-gray-900')}>
              {task.title}
            </h3>
            <div className="flex items-center gap-1 flex-shrink-0">
              <span className={clsx('text-xs px-2 py-0.5 rounded-full font-medium', PRIORITY_BG[task.priority])}>
                {PRIORITY_LABELS[task.priority]}
              </span>
              <button type="button"
                onClick={e => { e.stopPropagation(); dispatch(openModal({ type: 'delete', taskId: task.id })); }}
                className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-500 rounded transition-all">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
          </div>

          {task.description && <p className="text-xs text-gray-500 mt-1 line-clamp-2">{task.description}</p>}

          <div className="flex items-center flex-wrap gap-2 mt-2">
            <span className={clsx('text-xs px-2 py-0.5 rounded-full', STATUS_COLORS[task.status])}>{STATUS_LABELS[task.status]}</span>
            {project && <Badge color={project.color}>{project.name}</Badge>}
            {taskTags.map(t => <Badge key={t.id} color={t.color}>{t.name}</Badge>)}
            {task.dueDate && (
              <span className={clsx('text-xs flex items-center gap-1', overdue ? 'text-red-500' : 'text-gray-400')}>
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                {formatDate(task.dueDate)}{overdue && ' — протерм.'}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
});
export default TaskCard;
