import React, { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Award,
  Bell,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Compass,
  Download,
  GraduationCap,
  Home,
  LogOut,
  ShieldCheck,
  User,
  Wifi,
  WifiOff,
  Wrench,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export const AppShell: React.FC = () => {
  const { currentUser, logout, isOnline, isDemoMode, notifications, markNotificationRead, branding } =
    useAcademy();
  const [collapsed, setCollapsed] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const userNotifs = notifications.filter((n) => n.userId === currentUser?.id);
  const unreadCount = userNotifs.filter((n) => !n.read).length;

  const navItems = [
    { to: '/dashboard', label: 'Home', icon: Home },
    { to: '/my-learning', label: 'My Learning', icon: BookOpen },
    { to: '/courses', label: 'Courses', icon: Compass },
    { to: '/certificates', label: 'Certificates', icon: Award },
    { to: '/profile', label: 'Profile', icon: User },
  ];

  const handleInstall = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    setInstallPrompt(null);
  };

  const handleSignOut = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="flex min-h-screen bg-surface-bg text-ink-900">
      {/* Desktop & Tablet Collapsible Sidebar */}
      <aside
        className={`no-print sticky top-0 hidden h-screen flex-col border-r border-navy-800/30 bg-navy-900 text-white transition-all duration-200 md:flex ${
          collapsed ? 'w-[78px]' : 'w-[252px]'
        }`}
      >
        <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-white/10 px-4">
          <Link to="/dashboard" className="flex items-center gap-2.5 overflow-hidden">
            <img src="/icons/icon.svg" alt="Instructify CPD" className="h-9 w-9 shrink-0 rounded-xl shadow-sm" />
            {!collapsed && (
              <div className="leading-tight">
                <span className="block text-[15px] font-extrabold tracking-tight text-white">
                  Instructify
                </span>
                <span className="block text-[10.5px] font-bold uppercase tracking-[0.12em] text-gold-500">
                  CPD Academy
                </span>
              </div>
            )}
          </Link>
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="rounded-lg p-1.5 text-royal-100 hover:bg-white/10"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-3.5" aria-label="Main navigation">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] font-semibold transition ${
                  isActive
                    ? 'bg-gold-500 text-ink-900 shadow-sm'
                    : 'text-royal-100 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <Icon className="h-5 w-5 shrink-0" />
              {!collapsed && <span>{label}</span>}
            </NavLink>
          ))}

          {(currentUser?.role === 'instructor' || currentUser?.role === 'admin') && (
            <div className="pt-4">
              {!collapsed && (
                <p className="mb-1.5 px-3 text-[11px] font-bold uppercase tracking-wider text-royal-100/60">
                  Management
                </p>
              )}
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] font-semibold transition ${
                    isActive
                      ? 'bg-tealbrand-500 text-white'
                      : 'text-royal-100 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                {currentUser.role === 'admin' ? (
                  <ShieldCheck className="h-5 w-5 shrink-0" />
                ) : (
                  <Wrench className="h-5 w-5 shrink-0" />
                )}
                {!collapsed && (
                  <span>{currentUser.role === 'admin' ? 'Admin Portal' : 'Instructor Studio'}</span>
                )}
              </NavLink>
            </div>
          )}

          <div className="pt-2">
            <NavLink
              to="/verify"
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] font-semibold transition ${
                  isActive
                    ? 'bg-white/15 text-white'
                    : 'text-royal-100/80 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <GraduationCap className="h-5 w-5 shrink-0" />
              {!collapsed && <span>Verify Certificate</span>}
            </NavLink>
          </div>
        </nav>

        <div className="shrink-0 border-t border-white/10 p-3">
          {!collapsed && currentUser && (
            <div className="mb-2.5 flex items-center gap-2.5 rounded-xl bg-white/10 px-3 py-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-500 text-xs font-extrabold uppercase text-ink-900">
                {currentUser.fullName.trim().charAt(0) || 'T'}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[13px] font-bold capitalize text-white">
                  {currentUser.fullName}
                </p>
                <p className="truncate text-[11px] font-medium capitalize text-gold-500">
                  {currentUser.role}
                </p>
              </div>
            </div>
          )}
          <button
            type="button"
            onClick={handleSignOut}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 px-3 py-2 text-xs font-semibold text-royal-100 transition hover:bg-white/10 hover:text-white"
          >
            <LogOut className="h-4 w-4" />
            {!collapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="no-print sticky top-0 z-30 border-b border-surface-divider bg-white/95 backdrop-blur">
          <div className="flex h-[60px] items-center justify-between px-4 md:px-7">
          <div className="flex items-center gap-2.5">
            <Link to="/dashboard" className="flex items-center gap-2 md:hidden">
              <img src="/icons/icon.svg" alt="Instructify" className="h-8 w-8 rounded-lg" />
              <span className="text-sm font-extrabold text-navy-900">Instructify CPD</span>
            </Link>
            {isDemoMode && (
              <span className="hidden items-center gap-1.5 rounded-full border border-royal-100 bg-royal-50 px-3 py-1 text-[11.5px] font-semibold text-navy-800 sm:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-royal-600" />
                Local Demo Mode (Firebase Ready)
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                isOnline
                  ? 'bg-tealbrand-100 text-tealbrand-600'
                  : 'bg-amber-100 text-amber-800'
              }`}
              title={isOnline ? 'Connected — progress syncs automatically' : 'Offline — viewing cached lessons'}
            >
              {isOnline ? <Wifi className="h-3.5 w-3.5" /> : <WifiOff className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{isOnline ? 'Online' : 'Offline Mode'}</span>
            </span>

            {installPrompt && (
              <button
                type="button"
                onClick={handleInstall}
                className="inline-flex items-center gap-1.5 rounded-xl bg-royal-50 px-3 py-1.5 text-xs font-bold text-royal-600 hover:bg-royal-100"
              >
                <Download className="h-3.5 w-3.5" />
                Install App
              </button>
            )}

            {/* Notifications */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowNotif((s) => !s)}
                aria-label="Notifications"
                className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-surface-border bg-white text-ink-600 hover:bg-royal-50 hover:text-royal-600"
              >
                <Bell className="h-5 w-5" />
                {unreadCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-gold-500 px-1 text-[11px] font-extrabold text-ink-900">
                    {unreadCount}
                  </span>
                )}
              </button>

              {showNotif && (
                <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-surface-border bg-white p-3 shadow-card-hover">
                  <div className="mb-2 flex items-center justify-between border-b border-surface-divider pb-2">
                    <span className="text-sm font-bold text-navy-900">Notifications</span>
                    <button
                      type="button"
                      onClick={() => setShowNotif(false)}
                      className="text-xs font-semibold text-royal-600"
                    >
                      Close
                    </button>
                  </div>
                  <div className="max-h-72 space-y-2 overflow-y-auto">
                    {userNotifs.length === 0 ? (
                      <p className="py-4 text-center text-xs text-ink-400">No notifications yet.</p>
                    ) : (
                      userNotifs.slice(0, 8).map((n) => (
                        <button
                          key={n.id}
                          type="button"
                          onClick={() => markNotificationRead(n.id)}
                          className={`w-full rounded-xl p-2.5 text-left transition ${
                            n.read ? 'bg-surface-bg' : 'bg-royal-50 ring-1 ring-royal-100'
                          }`}
                        >
                          <p className="text-xs font-bold text-ink-900">{n.title}</p>
                          <p className="mt-0.5 text-xs text-ink-600">{n.message}</p>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
          </div>
          <div className="h-[3px] bg-gradient-to-r from-gold-500 via-gold-600 to-gold-500" />
        </header>

        {/* Page Container */}
        <main className="pb-safe-nav mx-auto w-full max-w-[1200px] flex-1 px-4 py-5 md:px-7 md:py-6 md:pb-10">
          <Outlet />
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar (5 Tabs as specified) */}
      <nav
        aria-label="Mobile navigation"
        className="no-print fixed bottom-0 left-0 right-0 z-40 grid grid-cols-5 border-t border-surface-border bg-white/95 pb-[env(safe-area-inset-bottom,0px)] backdrop-blur md:hidden"
      >
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex min-h-[58px] flex-col items-center justify-center gap-0.5 px-1 text-[11px] font-semibold transition ${
                isActive ? 'text-royal-600' : 'text-ink-400 hover:text-ink-900'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={`flex h-7 w-11 items-center justify-center rounded-full ${
                    isActive ? 'bg-royal-50 text-royal-600' : ''
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span className="truncate">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  );
};
