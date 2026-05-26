import api from './client';
import type { Task, CreateTaskDto, UpdateTaskDto } from '@/shared/types';

export const tasksApi = {
  getAll: () => api.get<Task[]>('/tasks').then(r => r.data),
  getById: (id: string) => api.get<Task>(`/tasks/${id}`).then(r => r.data),
  create: (data: CreateTaskDto) =>
    api.post<Task>('/tasks', { ...data, id: Date.now().toString(), createdAt: new Date().toISOString() }).then(r => r.data),
  update: (id: string, data: UpdateTaskDto) =>
    api.patch<Task>(`/tasks/${id}`, data).then(r => r.data),
  remove: (id: string) => api.delete(`/tasks/${id}`).then(() => undefined as void),
};
