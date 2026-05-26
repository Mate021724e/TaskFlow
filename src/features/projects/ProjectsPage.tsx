import { useState } from 'react';
import { useProjects, useCreateProject, useDeleteProject, useTags, useCreateTag } from './useProjects';
import { useTasks } from '@/features/tasks/useTasks';
import { Button, Spinner } from '@/shared/ui';

export default function ProjectsPage() {
  const { data: projects = [], isLoading } = useProjects();
  const { data: tasks = [] } = useTasks();
  const { data: tags = [] } = useTags();
  const createProject = useCreateProject();
  const deleteProject = useDeleteProject();
  const createTag = useCreateTag();

  const [pName, setPName] = useState('');
  const [pDesc, setPDesc] = useState('');
  const [pColor, setPColor] = useState('#3b82f6');
  const [tName, setTName] = useState('');
  const [tColor, setTColor] = useState('#22c55e');

  if (isLoading) return <div className="flex justify-center py-20"><Spinner size="lg" /></div>;

  const handleCreateProject = async () => {
    if (!pName.trim()) return;
    await createProject.mutateAsync({ name: pName.trim(), description: pDesc, color: pColor });
    setPName(''); setPDesc(''); setPColor('#3b82f6');
  };

  const handleCreateTag = async () => {
    if (!tName.trim()) return;
    await createTag.mutateAsync({ name: tName.trim(), color: tColor });
    setTName(''); setTColor('#22c55e');
  };

  const fieldCls = 'border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500';

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      <div className="px-6 py-4 border-b bg-white">
        <h1 className="text-xl font-bold text-gray-900">Проекти та теги</h1>
      </div>
      <div className="p-6 flex flex-col gap-6">

        {/* Create project */}
        <div className="bg-white rounded-xl border p-5">
          <h2 className="font-semibold text-gray-800 mb-4">Новий проект</h2>
          <div className="flex flex-wrap gap-3 items-end">
            <div className="flex flex-col gap-1">
              <label className="text-xs text-gray-600">Назва</label>
              <input className={fieldCls} placeholder="Назва проекту..." value={pName} onChange={e => setPName(e.target.value)} style={{ width: 200 }} />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs text-gray-600">Опис</label>
              <input className={fieldCls} placeholder="Опис..." value={pDesc} onChange={e => setPDesc(e.target.value)} style={{ width: 240 }} />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs text-gray-600">Колір</label>
              <input type="color" value={pColor} onChange={e => setPColor(e.target.value)}
                className="w-10 h-9 rounded-lg border border-gray-300 cursor-pointer p-0.5" />
            </div>
            <Button onClick={handleCreateProject} isLoading={createProject.isPending} disabled={!pName.trim()}>
              Створити
            </Button>
          </div>
        </div>

        {/* Projects list */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map(p => {
            const pt = tasks.filter(t => t.projectId === p.id);
            const pd = pt.filter(t => t.status === 'done').length;
            const pp = pt.length ? Math.round((pd / pt.length) * 100) : 0;
            return (
              <div key={p.id} className="bg-white rounded-xl border p-5 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="w-4 h-4 rounded-full" style={{ backgroundColor: p.color }} />
                    <div>
                      <h3 className="font-semibold text-gray-900">{p.name}</h3>
                      {p.description && <p className="text-xs text-gray-500">{p.description}</p>}
                    </div>
                  </div>
                  <button onClick={() => deleteProject.mutate(p.id)}
                    className="text-gray-300 hover:text-red-500 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
                <div className="flex justify-between text-xs text-gray-500 mb-1.5">
                  <span>{pt.length} задач</span><span>{pp}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-1.5">
                  <div className="h-1.5 rounded-full" style={{ width: `${pp}%`, backgroundColor: p.color }} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Tags */}
        <div className="bg-white rounded-xl border p-5">
          <h2 className="font-semibold text-gray-800 mb-4">Теги</h2>
          <div className="flex flex-wrap gap-3 items-end mb-4">
            <div className="flex flex-col gap-1">
              <label className="text-xs text-gray-600">Назва тегу</label>
              <input className={fieldCls} placeholder="Назва тегу..." value={tName} onChange={e => setTName(e.target.value)} style={{ width: 180 }} />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs text-gray-600">Колір</label>
              <input type="color" value={tColor} onChange={e => setTColor(e.target.value)}
                className="w-10 h-9 rounded-lg border border-gray-300 cursor-pointer p-0.5" />
            </div>
            <Button onClick={handleCreateTag} isLoading={createTag.isPending} disabled={!tName.trim()}>
              Додати тег
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {tags.map(tag => (
              <span key={tag.id} className="px-3 py-1 rounded-full text-xs font-medium border-2"
                style={{ backgroundColor: tag.color + '20', color: tag.color, borderColor: tag.color }}>
                {tag.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
