import api from './client';
import type { Project, Tag, CreateProjectDto, CreateTagDto } from '@/shared/types';

export const projectsApi = {
  getAll: () => api.get<Project[]>('/projects').then(r => r.data),
  create: (data: CreateProjectDto) =>
    api.post<Project>('/projects', { ...data, id: Date.now().toString(), createdAt: new Date().toISOString() }).then(r => r.data),
  remove: (id: string) => api.delete(`/projects/${id}`).then(() => undefined as void),
};

export const tagsApi = {
  getAll: () => api.get<Tag[]>('/tags').then(r => r.data),
  create: (data: CreateTagDto) =>
    api.post<Tag>('/tags', { ...data, id: Date.now().toString() }).then(r => r.data),
  remove: (id: string) => api.delete(`/tags/${id}`).then(() => undefined as void),
};
