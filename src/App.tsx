import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '@/app/store';
import { toggleSidebar } from '@/features/tasks/uiSlice';
import Sidebar from '@/shared/ui/Sidebar';
import LoginPage from '@/features/auth/LoginPage';
import TasksPage from '@/features/tasks/TasksPage';
import DashboardPage from '@/features/tasks/DashboardPage';
import ProjectsPage from '@/features/projects/ProjectsPage';

function Layout() {
  const dispatch = useAppDispatch();
  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0">
        <header className="flex items-center gap-3 px-4 py-3 bg-white border-b">
          <button onClick={() => dispatch(toggleSidebar())}
            className="p-1.5 text-gray-500 hover:text-gray-800 hover:bg-gray-100 rounded-lg">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </header>
        <main className="flex-1 overflow-hidden">
          <Routes>
            <Route path="/" element={<TasksPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  const auth = useAppSelector(s => s.auth.isAuthenticated);
  return (
    <BrowserRouter>
      {auth ? <Layout /> : <LoginPage />}
    </BrowserRouter>
  );
}
