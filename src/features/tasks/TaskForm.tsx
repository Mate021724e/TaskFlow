import { useState } from 'react';
import { Button } from '@/shared/ui';
import type { Task, Project, Tag, TaskStatus, Priority } from '@/shared/types';
import { useCreateTask, useUpdateTask } from './useTasks';

interface Props { task?: Task; projects: Project[]; tags: Tag[]; onSuccess: () => void; }

const field = 'block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500';

export default function TaskForm({ task, projects, tags, onSuccess }: Props) {
  const createTask = useCreateTask();
  const updateTask = useUpdateTask();

  const [title, setTitle]       = useState(task?.title ?? '');
  const [desc, setDesc]         = useState(task?.description ?? '');
  const [status, setStatus]     = useState<TaskStatus>(task?.status ?? 'todo');
  const [priority, setPriority] = useState<Priority>(task?.priority ?? 'medium');
  const [projectId, setProjectId] = useState(task?.projectId ?? '');
  const [dueDate, setDueDate]   = useState(task?.dueDate ?? '');
  const [tagIds, setTagIds]     = useState<string[]>(task?.tagIds ?? []);
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);

  const toggleTag = (id: string) =>
    setTagIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) { setError("Назва є обов'язковою"); return; }
    setError('');
    setLoading(true);
    try {
      const payload = {
        title: title.trim(),
        description: desc.trim() || undefined,
        status,
        priority,
        projectId: projectId || undefined,
        tagIds,
        dueDate: dueDate || undefined,
      };
      if (task) {
        await updateTask.mutateAsync({ id: task.id, data: payload });
      } else {
        await createTask.mutateAsync(payload);
      }
      onSuccess();
    } catch {
      setError('Помилка збереження. Спробуйте ще раз.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {/* Title */}
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-700">Назва задачі *</label>
        <input
          className={field + (error ? ' border-red-400' : '')}
          placeholder="Введіть назву..."
          value={title}
          onChange={e => { setTitle(e.target.value); setError(''); }}
        />
        {error && <p className="text-xs text-red-500">{error}</p>}
      </div>

      {/* Description */}
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-700">Опис</label>
        <textarea
          className={field + ' resize-none'}
          placeholder="Детальний опис задачі..."
          rows={3}
          value={desc}
          onChange={e => setDesc(e.target.value)}
        />
      </div>

      {/* Status + Priority */}
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Статус</label>
          <select className={field} value={status} onChange={e => setStatus(e.target.value as TaskStatus)}>
            <option value="todo">До виконання</option>
            <option value="in_progress">В процесі</option>
            <option value="done">Виконано</option>
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Пріоритет</label>
          <select className={field} value={priority} onChange={e => setPriority(e.target.value as Priority)}>
            <option value="low">Низький</option>
            <option value="medium">Середній</option>
            <option value="high">Високий</option>
            <option value="urgent">Терміново</option>
          </select>
        </div>
      </div>

      {/* Project + Due date */}
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Проект</label>
          <select className={field} value={projectId} onChange={e => setProjectId(e.target.value)}>
            <option value="">— без проекту —</option>
            {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Дедлайн</label>
          <input type="date" className={field} value={dueDate} onChange={e => setDueDate(e.target.value)} />
        </div>
      </div>

      {/* Tags */}
      {tags.length > 0 && (
        <div>
          <label className="text-sm font-medium text-gray-700 block mb-2">Теги</label>
          <div className="flex flex-wrap gap-2">
            {tags.map(tag => {
              const active = tagIds.includes(tag.id);
              return (
                <button key={tag.id} type="button" onClick={() => toggleTag(tag.id)}
                  className="px-3 py-1 rounded-full text-xs font-medium border-2 transition-all"
                  style={active
                    ? { backgroundColor: tag.color + '25', color: tag.color, borderColor: tag.color }
                    : { backgroundColor: '#f9fafb', color: '#6b7280', borderColor: '#e5e7eb' }}>
                  {tag.name}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="pt-2 border-t">
        <Button type="submit" isLoading={loading} className="w-full">
          {task ? 'Зберегти зміни' : 'Створити задачу'}
        </Button>
      </div>
    </form>
  );
}
