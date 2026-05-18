import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import LoadingSpinner from './components/LoadingSpinner';
import DashboardLayout from './components/DashboardLayout';
import AdminLayout from './components/AdminLayout';

import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Income from './pages/Income';
import Expenses from './pages/Expenses';
import Budget from './pages/Budget';
import SavingsGoals from './pages/SavingsGoals';
import BusinessIdeas from './pages/BusinessIdeas';
import InvestmentOptions from './pages/InvestmentOptions';
import ProfitCalculator from './pages/ProfitCalculator';
import ScamChecker from './pages/ScamChecker';
import Learning from './pages/Learning';
import SavedIdeas from './pages/SavedIdeas';
import Settings from './pages/Settings';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminBusinessIdeas from './pages/admin/AdminBusinessIdeas';
import AdminInvestments from './pages/admin/AdminInvestments';
import AdminLearning from './pages/admin/AdminLearning';

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

function AdminRoute({ children }) {
  const { user, loading, isAdmin } = useAuth();
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }
  if (!user) return <Navigate to="/login" replace />;
  if (!isAdmin) return <Navigate to="/dashboard" replace />;
  return children;
}

function PublicOnly({ children }) {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }
  if (user) return <Navigate to={user.role === 'admin' ? '/admin' : '/dashboard'} replace />;
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<PublicOnly><Login /></PublicOnly>} />
      <Route path="/register" element={<PublicOnly><Register /></PublicOnly>} />

      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/income" element={<Income />} />
        <Route path="/expenses" element={<Expenses />} />
        <Route path="/budget" element={<Budget />} />
        <Route path="/savings" element={<SavingsGoals />} />
        <Route path="/business-ideas" element={<BusinessIdeas />} />
        <Route path="/investments" element={<InvestmentOptions />} />
        <Route path="/profit-calculator" element={<ProfitCalculator />} />
        <Route path="/scam-checker" element={<ScamChecker />} />
        <Route path="/learning" element={<Learning />} />
        <Route path="/saved" element={<SavedIdeas />} />
        <Route path="/settings" element={<Settings />} />
      </Route>

      <Route
        element={
          <AdminRoute>
            <AdminLayout />
          </AdminRoute>
        }
      >
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/business-ideas" element={<AdminBusinessIdeas />} />
        <Route path="/admin/investments" element={<AdminInvestments />} />
        <Route path="/admin/learning" element={<AdminLearning />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
