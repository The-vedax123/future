import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Wallet,
  Receipt,
  PiggyBank,
  Target,
  Briefcase,
  TrendingUp,
  Calculator,
  ShieldAlert,
  GraduationCap,
  Bookmark,
  Settings,
  Users,
  Leaf,
  LogOut,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { cn } from '../lib/utils';

const userLinks = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/income', label: 'Income', icon: Wallet },
  { to: '/expenses', label: 'Expenses', icon: Receipt },
  { to: '/budget', label: 'Budget', icon: PiggyBank },
  { to: '/savings', label: 'Savings Goals', icon: Target },
  { to: '/business-ideas', label: 'Business Ideas', icon: Briefcase },
  { to: '/investments', label: 'Investments', icon: TrendingUp },
  { to: '/profit-calculator', label: 'Profit Calculator', icon: Calculator },
  { to: '/scam-checker', label: 'Scam Checker', icon: ShieldAlert },
  { to: '/learning', label: 'Learning', icon: GraduationCap },
  { to: '/saved', label: 'Saved Ideas', icon: Bookmark },
  { to: '/settings', label: 'Settings', icon: Settings },
];

const adminLinks = [
  { to: '/admin', label: 'Admin Home', icon: Users },
  { to: '/admin/business-ideas', label: 'Business Ideas', icon: Briefcase },
  { to: '/admin/investments', label: 'Investments', icon: TrendingUp },
  { to: '/admin/learning', label: 'Learning', icon: GraduationCap },
];

export default function Sidebar({ admin = false }) {
  const { user, logout, isAdmin } = useAuth();
  const links = admin ? adminLinks : userLinks;

  return (
    <aside className="flex h-full w-64 flex-col border-r border-slate-200 bg-navy text-white">
      <div className="flex items-center gap-2 border-b border-white/10 px-5 py-5">
        <Leaf className="h-7 w-7 text-green-400" />
        <span className="font-bold">KwachaGrow</span>
      </div>
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/dashboard' || to === '/admin'}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                isActive ? 'bg-green-600 text-white' : 'text-slate-300 hover:bg-white/10 hover:text-white'
              )
            }
          >
            <Icon className="h-4 w-4 shrink-0" />
            {label}
          </NavLink>
        ))}
        {!admin && isAdmin && (
          <>
            <p className="px-3 pt-4 pb-1 text-xs font-semibold uppercase text-slate-500">Admin</p>
            {adminLinks.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/admin'}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                    isActive ? 'bg-green-600 text-white' : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  )
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                {label}
              </NavLink>
            ))}
          </>
        )}
      </nav>
      <div className="border-t border-white/10 p-4">
        <p className="truncate text-sm font-medium">{user?.fullName || user?.email}</p>
        <button
          type="button"
          onClick={logout}
          className="mt-2 flex w-full items-center gap-2 rounded-lg px-2 py-2 text-sm text-slate-300 hover:bg-white/10 hover:text-white"
        >
          <LogOut className="h-4 w-4" />
          Log out
        </button>
      </div>
    </aside>
  );
}
