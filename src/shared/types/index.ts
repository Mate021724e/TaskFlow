export type TaskStatus = 'todo' | 'in_progress' | 'done';
export type Priority = 'low' | 'medium' | 'high' | 'urgent';

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: Priority;
  projectId?: string;
  tagIds: string[];
  dueDate?: string;
  createdAt: string;
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  color: string;
  createdAt: string;
}

export interface Tag {
  id: string;
  name: string;
  color: string;
}

export interface TaskFilters {
  status: TaskStatus | '';
  priority: Priority | '';
  projectId: string;
  tagIds: string[];
  search: string;
}

export type SortField = 'createdAt' | 'dueDate' | 'priority' | 'title';
export type SortDirection = 'asc' | 'desc';
export interface TaskSort { field: SortField; direction: SortDirection; }
export type CreateTaskDto = Omit<Task, 'id' | 'createdAt'>;
export type UpdateTaskDto = Partial<Omit<Task, 'id' | 'createdAt'>>;
export type CreateProjectDto = Omit<Project, 'id' | 'createdAt'>;
export type CreateTagDto = Omit<Tag, 'id'>;
