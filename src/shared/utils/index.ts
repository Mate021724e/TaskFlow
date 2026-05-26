import type { Priority, TaskStatus } from '@/shared/types';

export const PRIORITY_LABELS: Record<Priority, string> = {
  low: 'Низький', medium: 'Середній', high: 'Високий', urgent: 'Терміново',
};
export const PRIORITY_COLORS: Record<Priority, string> = {
  low: '#6b7280', medium: '#f59e0b', high: '#ef4444', urgent: '#dc2626',
};
export const PRIORITY_BG: Record<Priority, string> = {
  low:    'bg-gray-100 text-gray-600',
  medium: 'bg-yellow-100 text-yellow-700',
  high:   'bg-red-100 text-red-700',
  urgent: 'bg-red-200 text-red-800',
};
export const STATUS_LABELS: Record<TaskStatus, string> = {
  todo: 'До виконання', in_progress: 'В процесі', done: 'Виконано',
};
export const STATUS_COLORS: Record<TaskStatus, string> = {
  todo: 'bg-gray-100 text-gray-700',
  in_progress: 'bg-blue-100 text-blue-700',
  done: 'bg-green-100 text-green-700',
};
export function formatDate(d?: string) {
  if (!d) return '';
  return new Date(d).toLocaleDateString('uk-UA', { day: '2-digit', month: '2-digit', year: 'numeric' });
}
export function isOverdue(dueDate?: string) {
  if (!dueDate) return false;
  return new Date(dueDate) < new Date();
}
