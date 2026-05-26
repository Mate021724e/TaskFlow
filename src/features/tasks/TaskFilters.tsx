import { useAppDispatch, useAppSelector } from '@/app/store';
import { setFilters, resetFilters, setSort } from './uiSlice';
import type { Project, Tag } from '@/shared/types';

const sel = 'border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500';

export default function TaskFilters({ projects, tags }: { projects: Project[]; tags: Tag[] }) {
  const dispatch = useAppDispatch();
  const filters = useAppSelector(s => s.ui.filters);
  const sort = useAppSelector(s => s.ui.sort);
  const hasActive = filters.status || filters.priority || filters.projectId || filters.tagIds.length || filters.search;

  return (
    <div className="bg-white border-b px-4 py-3 flex flex-wrap items-center gap-3">
      <input className={sel} placeholder="Пошук..." value={filters.search}
        onChange={e => dispatch(setFilters({ search: e.target.value }))} style={{ width: 180 }} />

      <select className={sel} value={filters.status} onChange={e => dispatch(setFilters({ status: e.target.value as any }))}>
        <option value="">Всі статуси</option>
        <option value="todo">До виконання</option>
        <option value="in_progress">В процесі</option>
        <option value="done">Виконано</option>
      </select>

      <select className={sel} value={filters.priority} onChange={e => dispatch(setFilters({ priority: e.target.value as any }))}>
        <option value="">Всі пріоритети</option>
        <option value="urgent">Терміново</option>
        <option value="high">Високий</option>
        <option value="medium">Середній</option>
        <option value="low">Низький</option>
      </select>

      <select className={sel} value={filters.projectId} onChange={e => dispatch(setFilters({ projectId: e.target.value }))}>
        <option value="">Всі проекти</option>
        {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
      </select>

      <select className={sel} value={`${sort.field}:${sort.direction}`}
        onChange={e => { const [f, d] = e.target.value.split(':'); dispatch(setSort({ field: f as any, direction: d as any })); }}>
        <option value="createdAt:desc">Спочатку нові</option>
        <option value="createdAt:asc">Спочатку старі</option>
        <option value="dueDate:asc">Дедлайн ↑</option>
        <option value="priority:desc">Пріоритет ↑</option>
        <option value="title:asc">Назва А-Я</option>
      </select>

      {!!hasActive && (
        <button onClick={() => dispatch(resetFilters())}
          className="px-3 py-2 text-sm text-gray-500 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors">
          Скинути
        </button>
      )}

      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 w-full">
          {tags.map(tag => {
            const active = filters.tagIds.includes(tag.id);
            return (
              <button key={tag.id} onClick={() => dispatch(setFilters({ tagIds: active ? filters.tagIds.filter(id => id !== tag.id) : [...filters.tagIds, tag.id] }))}
                className="px-2.5 py-0.5 rounded-full text-xs font-medium border transition-all"
                style={active ? { backgroundColor: tag.color + '25', color: tag.color, borderColor: tag.color } : { backgroundColor: '#f3f4f6', color: '#6b7280', borderColor: '#e5e7eb' }}>
                {tag.name}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
