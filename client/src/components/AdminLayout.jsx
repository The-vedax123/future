import { Outlet, Link } from 'react-router-dom';
import Sidebar from './Sidebar';
import { Button } from './ui/button';
import LoadingSpinner from './LoadingSpinner';
import { useAuth } from '../context/AuthContext';

export default function AdminLayout() {
  const { loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar admin />
      <div className="flex flex-1 flex-col min-w-0">
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
          <div>
            <h1 className="text-lg font-semibold text-navy">Admin panel</h1>
            <p className="text-sm text-slate-500">Manage platform content for all users.</p>
          </div>
          <Link to="/dashboard">
            <Button variant="outline" size="sm">Back to app</Button>
          </Link>
        </header>
        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
