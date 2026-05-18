import { Link } from 'react-router-dom';
import { Leaf } from 'lucide-react';
import { Button } from './ui/button';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user } = useAuth();
  const links = [
    { to: '/#features', label: 'Features' },
    { to: '/#how-it-works', label: 'How it works' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 font-bold text-navy">
          <Leaf className="h-7 w-7 text-green-600" />
          KwachaGrow
        </Link>
        <div className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <a key={link.to} href={link.to} className="text-sm font-medium text-slate-600 hover:text-green-600">
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          {user ? (
            <Link to="/dashboard">
              <Button size="sm">Dashboard</Button>
            </Link>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost" size="sm">Log in</Button>
              </Link>
              <Link to="/register">
                <Button size="sm">Get started</Button>
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
