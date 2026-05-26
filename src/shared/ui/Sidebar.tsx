import clsx from 'clsx';
import { NavLink } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/app/store';
import { logout } from '@/features/auth/authSlice';
import { setFilters } from '@/features/tasks/uiSlice';
import { useProjects } from '@/features/projects/useProjects';

export default function Sidebar() {
  const dispatch = useAppDispatch();
  const { username } = useAppSelector(s => s.auth);
  const { data: projects = [] } = useProjects();
  const open = useAppSelector(s => s.ui.sidebarOpen);

  const nav = 'flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors';

  return (
    <aside className={clsx('flex flex-col h-full bg-white border-r transition-all duration-200 flex-shrink-0', open ? 'w-60' : 'w-0 overflow-hidden')}>
      <div className="flex items-center gap-2 px-4 py-4 border-b">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
        </div>
        <span className="font-bold text-gray-900 text-lg">TaskFlow</span>
      </div>

      <nav className="flex-1 px-3 py-4 flex flex-col gap-1 overflow-y-auto">
        <NavLink to="/" end className={({ isActive }) => clsx(nav, isActive ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-100')}
          onClick={() => dispatch(setFilters({ projectId: '' }))}>
          <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
          </svg>
          Всі задачі
        </NavLink>

        <NavLink to="/dashboard" className={({ isActive }) => clsx(nav, isActive ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-100')}>
          <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          Дашборд
        </NavLink>

        <NavLink to="/projects" className={({ isActive }) => clsx(nav, isActive ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-100')}>
          <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
          </svg>
          Проекти та теги
        </NavLink>

        {projects.length > 0 && (
          <>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 mt-3 mb-1">Проекти</p>
            {projects.map(p => (
              <NavLink key={p.id} to="/"
                className={clsx(nav, 'text-gray-600 hover:bg-gray-100')}
                onClick={() => dispatch(setFilters({ projectId: p.id }))}>
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: p.color }} />
                <span className="truncate">{p.name}</span>
              </NavLink>
            ))}
          </>
        )}
      </nav>

      <div className="px-3 py-3 border-t">
        <div className="flex items-center gap-2 px-3 py-2">
          <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
            {username.charAt(0).toUpperCase()}
          </div>
          <span className="text-sm font-medium text-gray-700 flex-1 truncate">{username}</span>
          <button onClick={() => dispatch(logout())} className="text-gray-400 hover:text-red-500 transition-colors" title="Вийти">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </button>
        </div>
      </div>
    </aside>
  );
}
