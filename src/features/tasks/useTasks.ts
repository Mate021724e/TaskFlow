import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { tasksApi } from '@/api/tasks';
import type { CreateTaskDto, UpdateTaskDto } from '@/shared/types';

const KEY = ['tasks'] as const;

export const useTasks = () => useQuery({ queryKey: KEY, queryFn: tasksApi.getAll, staleTime: 30_000 });
export const useTask = (id: string) => useQuery({ queryKey: [...KEY, id], queryFn: () => tasksApi.getById(id), enabled: !!id });

export function useCreateTask() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: (d: CreateTaskDto) => tasksApi.create(d), onSuccess: () => qc.invalidateQueries({ queryKey: KEY }) });
}
export function useUpdateTask() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: ({ id, data }: { id: string; data: UpdateTaskDto }) => tasksApi.update(id, data), onSuccess: () => qc.invalidateQueries({ queryKey: KEY }) });
}
export function useDeleteTask() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: (id: string) => tasksApi.remove(id), onSuccess: () => qc.invalidateQueries({ queryKey: KEY }) });
}
