import { Modal, Button, Spinner } from '@/shared/ui';
import TaskForm from './TaskForm';
import { useAppDispatch, useAppSelector } from '@/app/store';
import { closeModal } from './uiSlice';
import { useTask, useDeleteTask } from './useTasks';
import type { Project, Tag } from '@/shared/types';

export default function TaskModals({ projects, tags }: { projects: Project[]; tags: Tag[] }) {
  const dispatch = useAppDispatch();
  const { type, taskId } = useAppSelector(s => s.ui.modal);
  const close = () => dispatch(closeModal());

  if (type === 'create') {
    return (
      <Modal isOpen title="Нова задача" onClose={close}>
        <TaskForm projects={projects} tags={tags} onSuccess={close} />
      </Modal>
    );
  }
  if (type === 'edit' && taskId) {
    return <EditModal taskId={taskId} projects={projects} tags={tags} onClose={close} />;
  }
  if (type === 'delete' && taskId) {
    return <DeleteModal taskId={taskId} onClose={close} />;
  }
  return null;
}

function EditModal({ taskId, projects, tags, onClose }: { taskId: string; projects: Project[]; tags: Tag[]; onClose: () => void }) {
  const { data: task, isLoading } = useTask(taskId);
  return (
    <Modal isOpen title="Редагувати задачу" onClose={onClose}>
      {isLoading ? <div className="flex justify-center py-8"><Spinner /></div>
        : task ? <TaskForm task={task} projects={projects} tags={tags} onSuccess={onClose} />
        : <p className="text-sm text-red-500">Задачу не знайдено</p>}
    </Modal>
  );
}

function DeleteModal({ taskId, onClose }: { taskId: string; onClose: () => void }) {
  const del = useDeleteTask();
  return (
    <Modal isOpen title="Видалити задачу" onClose={onClose}>
      <p className="text-sm text-gray-600 mb-6">Ви впевнені? Цю дію не можна скасувати.</p>
      <div className="flex gap-2 justify-end">
        <Button variant="secondary" onClick={onClose}>Скасувати</Button>
        <Button variant="danger" isLoading={del.isPending} onClick={async () => { await del.mutateAsync(taskId); onClose(); }}>
          Видалити
        </Button>
      </div>
    </Modal>
  );
}
