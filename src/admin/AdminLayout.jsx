import React, { useState } from 'react';
import { Link, NavLink, Navigate, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Inbox,
  ShieldAlert,
  Bell,
  Building2,
  Images,
  GraduationCap,
  FileText,
  Quote,
  Settings,
  LogOut,
  Menu,
  X,
  ExternalLink,
  Database,
} from 'lucide-react';
import { useAuth } from '@/admin/AuthContext';
import { SchoolCrest } from '@/components/ui/SchoolCrest';

const ADMIN_NAV = [
  { label: 'Dashboard', to: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Admission Leads', to: '/admin/inquiries', icon: Inbox },
  { label: 'Grievances', to: '/admin/grievances', icon: ShieldAlert },
  { label: 'Notices & Ticker', to: '/admin/notices', icon: Bell },
  { label: 'Campuses', to: '/admin/campuses', icon: Building2 },
  { label: 'Gallery & Videos', to: '/admin/gallery', icon: Images },
  { label: 'Faculty', to: '/admin/faculty', icon: GraduationCap },
  { label: 'Documents / PDFs', to: '/admin/documents', icon: FileText },
  { label: 'Leadership', to: '/admin/leadership', icon: Quote },
  { label: 'Site Settings', to: '/admin/settings', icon: Settings },
];

export function AdminLayout() {
  const { isAuthenticated, loading, isConfigured, adminProfile, signOut } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory-100 text-sm text-ink-600">
        Verifying session...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  const handleLogout = async () => {
    await signOut();
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="flex min-h-screen bg-ivory-100 text-ink-900">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="no-print fixed inset-0 z-40 bg-forest-950/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`no-print fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-forest-900 text-white transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
          <Link to="/admin" className="flex items-center gap-2.5">
            <SchoolCrest className="h-10 w-10" variant="light" />
            <div className="leading-none">
              <p className="font-serif text-base font-semibold">V.L.M. CMS</p>
              <p className="text-[10px] uppercase tracking-[0.14em] text-gold-300 mt-0.5">
                Admin Portal
              </p>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="rounded p-1 text-white/70 hover:bg-white/10 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13.5px] font-medium transition-colors ${
                    isActive
                      ? 'bg-gold-400 text-forest-950'
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-3 space-y-2">
          <Link
            to="/"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-white/75 hover:bg-white/10 hover:text-white"
          >
            <ExternalLink className="h-3.5 w-3.5 text-gold-300" />
            View Public Site
          </Link>
          <div className="px-3 py-1 text-[11px] text-white/55 truncate">
            {adminProfile?.full_name} ({adminProfile?.role})
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-xs font-medium text-white hover:bg-white/20"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="no-print flex h-16 items-center justify-between border-b border-ivory-300 bg-white px-4 lg:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
              className="rounded-lg border border-ivory-300 p-2 text-forest-900 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="text-sm font-semibold text-ink-900">
              V.L.M. Hr. Sec. English School — Raipur CMS
            </span>
          </div>
          <span className="hidden sm:inline text-xs text-ink-500">
            {adminProfile?.email}
          </span>
        </header>

        {!isConfigured && (
          <div className="no-print m-4 flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">
            <Database className="h-4 w-4 shrink-0" />
            Firebase environment variables are missing — edits are disabled.
          </div>
        )}

        <main className="flex-1 p-4 sm:p-6 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
