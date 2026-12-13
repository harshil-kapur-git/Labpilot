import React, { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  Terminal,
  Eye,
  Bug,
  MessageSquare,
  Timer,
  BarChart3,
  User,
  Sun,
  Moon,
  Menu,
  X,
  ArrowLeft,
  Flame,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useProgress } from '../context/ProgressContext';

const APP_NAV = [
  { to: '/app', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { to: '/app/paths', label: 'Learning Paths', icon: BookOpen },
  { to: '/app/lab', label: 'Python Laboratory', icon: Terminal },
  { to: '/app/predict', label: 'Output Prediction', icon: Eye },
  { to: '/app/debug', label: 'Debugging Lab', icon: Bug },
  { to: '/app/viva', label: 'Viva Practice', icon: MessageSquare },
  { to: '/app/exam', label: 'Exam Simulator', icon: Timer },
  { to: '/app/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/app/progress', label: 'Progress & Profile', icon: User },
];

export const AppShell: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { progress } = useProgress();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isActive = (to: string, exact?: boolean) =>
    exact ? location.pathname === to : location.pathname.startsWith(to);

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="h-14 px-4 flex items-center justify-between border-b border-[var(--border-subtle)]">
        <Link to="/" className="flex items-center gap-2 font-semibold text-sm tracking-tight">
          <span className="w-6 h-6 rounded bg-[var(--accent-primary)] text-white flex items-center justify-center">
            <Terminal className="w-3.5 h-3.5" />
          </span>
          <span>LabPilot</span>
        </Link>
        <button
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-1 text-[var(--text-muted)]"
          aria-label="Close sidebar"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <nav className="flex-1 px-2.5 py-3 space-y-0.5 overflow-y-auto">
        {APP_NAV.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.to, item.exact);
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors ${
                active
                  ? 'bg-[var(--accent-subtle)] text-[var(--accent-primary)] font-medium'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)]'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-[var(--border-subtle)] space-y-2">
        <div className="flex items-center justify-between px-2 py-1.5 rounded-md bg-[var(--bg-tertiary)] text-xs">
          <div className="flex items-center gap-1.5 text-[var(--text-secondary)]">
            <Flame className="w-3.5 h-3.5 text-amber-500" />
            <span>{progress.streakDays}d streak</span>
          </div>
          <span className="text-[var(--text-muted)] truncate max-w-[100px]">
            {progress.profile.isGuest ? 'Guest' : progress.profile.name}
          </span>
        </div>
        <Link
          to="/"
          className="flex items-center gap-2 px-2 py-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Website</span>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[var(--bg-primary)] text-[var(--text-primary)]">
      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-60 shrink-0 border-r border-[var(--border-subtle)] bg-[var(--bg-secondary)] sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <aside className="relative w-64 max-w-full bg-[var(--bg-secondary)] border-r border-[var(--border-subtle)] h-full z-10">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 backdrop-blur-md sticky top-0 z-30 px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-1.5 rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)]"
              aria-label="Open menu"
            >
              <Menu className="w-4 h-4" />
            </button>
            <span className="text-sm font-medium text-[var(--text-secondary)]">
              {APP_NAV.find((n) => isActive(n.to, n.exact))?.label || 'LabPilot'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
