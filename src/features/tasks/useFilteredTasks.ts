import { useMemo } from 'react';
import type { Task, TaskFilters, TaskSort, Priority } from '@/shared/types';

const PRIO: Record<Priority, number> = { urgent: 4, high: 3, medium: 2, low: 1 };

export function useFilteredTasks(tasks: Task[], filters: TaskFilters, sort: TaskSort) {
  return useMemo(() => {
    let r = [...tasks];
    if (filters.search) { const q = filters.search.toLowerCase(); r = r.filter(t => t.title.toLowerCase().includes(q) || t.description?.toLowerCase().includes(q)); }
    if (filters.status)    r = r.filter(t => t.status === filters.status);
    if (filters.priority)  r = r.filter(t => t.priority === filters.priority);
    if (filters.projectId) r = r.filter(t => t.projectId === filters.projectId);
    if (filters.tagIds.length) r = r.filter(t => filters.tagIds.every(id => t.tagIds.includes(id)));
    r.sort((a, b) => {
      let c = 0;
      if (sort.field === 'title')    c = a.title.localeCompare(b.title, 'uk');
      else if (sort.field === 'priority') c = PRIO[a.priority] - PRIO[b.priority];
      else if (sort.field === 'dueDate')  c = (a.dueDate ?? '9999').localeCompare(b.dueDate ?? '9999');
      else c = a.createdAt.localeCompare(b.createdAt);
      return sort.direction === 'asc' ? c : -c;
    });
    return r;
  }, [tasks, filters, sort]);
}
