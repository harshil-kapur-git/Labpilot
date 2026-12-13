import React, { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Terminal, Sun, Moon, Menu, X, ArrowRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const NAV_LINKS = [
  { to: '/how-it-works', label: 'How it works' },
  { to: '/practice', label: 'Practice' },
  { to: '/practical-examinations', label: 'Practical Exams' },
  { to: '/resources', label: 'Resources' },
  { to: '/faq', label: 'FAQ' },
];

export const PublicLayout: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 font-semibold tracking-tight text-base">
            <span className="w-7 h-7 rounded-md bg-[var(--accent-primary)] text-white flex items-center justify-center">
              <Terminal className="w-4 h-4" />
            </span>
            <span>LabPilot</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((item) => {
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`text-sm transition-colors ${
                    active
                      ? 'text-[var(--text-primary)] font-medium'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <Link
              to="/app"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-white text-sm font-medium transition-colors"
            >
              <span>Open Lab</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              className="md:hidden p-2 rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)]"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 space-y-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="block py-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/app"
              onClick={() => setMobileOpen(false)}
              className="block mt-2 text-center py-2 rounded-md bg-[var(--accent-primary)] text-white text-sm font-medium"
            >
              Open Lab
            </Link>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-10 mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 font-semibold mb-2">
              <span className="w-6 h-6 rounded bg-[var(--accent-primary)] text-white flex items-center justify-center">
                <Terminal className="w-3.5 h-3.5" />
              </span>
              <span>LabPilot</span>
            </div>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              Free-first global programming laboratory and practical examination platform.
            </p>
          </div>
          <div>
            <h3 className="font-medium mb-2.5 text-xs uppercase tracking-wider text-[var(--text-muted)]">Platform</h3>
            <ul className="space-y-1.5 text-[var(--text-secondary)]">
              <li><Link to="/app/lab" className="hover:text-[var(--text-primary)]">Python Laboratory</Link></li>
              <li><Link to="/app/predict" className="hover:text-[var(--text-primary)]">Output Prediction</Link></li>
              <li><Link to="/app/debug" className="hover:text-[var(--text-primary)]">Debugging Lab</Link></li>
              <li><Link to="/app/exam" className="hover:text-[var(--text-primary)]">Exam Simulator</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-medium mb-2.5 text-xs uppercase tracking-wider text-[var(--text-muted)]">Guides</h3>
            <ul className="space-y-1.5 text-[var(--text-secondary)]">
              <li><Link to="/how-it-works" className="hover:text-[var(--text-primary)]">How it works</Link></li>
              <li><Link to="/practice" className="hover:text-[var(--text-primary)]">Practice</Link></li>
              <li><Link to="/practical-examinations" className="hover:text-[var(--text-primary)]">Practical Exams</Link></li>
              <li><Link to="/resources" className="hover:text-[var(--text-primary)]">Learning Resources</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-medium mb-2.5 text-xs uppercase tracking-wider text-[var(--text-muted)]">Company</h3>
            <ul className="space-y-1.5 text-[var(--text-secondary)]">
              <li><Link to="/about" className="hover:text-[var(--text-primary)]">About</Link></li>
              <li><Link to="/faq" className="hover:text-[var(--text-primary)]">FAQ</Link></li>
              <li><Link to="/contact" className="hover:text-[var(--text-primary)]">Contact</Link></li>
            </ul>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-8 pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-[var(--text-muted)]">
          <span>© {new Date().getFullYear()} LabPilot. Built for university students worldwide.</span>
          <span>Runs Python locally in your browser via WebAssembly (Pyodide).</span>
        </div>
      </footer>
    </div>
  );
};
