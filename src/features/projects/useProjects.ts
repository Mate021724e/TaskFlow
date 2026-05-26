import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { projectsApi, tagsApi } from '@/api/projects';
import type { CreateProjectDto, CreateTagDto } from '@/shared/types';

export const useProjects = () => useQuery({ queryKey: ['projects'], queryFn: projectsApi.getAll, staleTime: 60_000 });
export const useTags = () => useQuery({ queryKey: ['tags'], queryFn: tagsApi.getAll, staleTime: 60_000 });

export function useCreateProject() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: (d: CreateProjectDto) => projectsApi.create(d), onSuccess: () => qc.invalidateQueries({ queryKey: ['projects'] }) });
}
export function useDeleteProject() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: (id: string) => projectsApi.remove(id), onSuccess: () => qc.invalidateQueries({ queryKey: ['projects'] }) });
}
export function useCreateTag() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: (d: CreateTagDto) => tagsApi.create(d), onSuccess: () => qc.invalidateQueries({ queryKey: ['tags'] }) });
}
