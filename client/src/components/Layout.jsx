import React, { useContext, useMemo, useState } from 'react';
import { Link, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { ClipboardList, FilePlus2, Home, Menu, ShieldCheck, Users2, Wrench, X, BedDouble, LogOut } from 'lucide-react';
import Navbar from './Navbar';
import { AuthContext } from '../context/AuthContext';

const Sidebar = ({ isOpen, onClose, location, user, onLogout }) => {
  const navItems = useMemo(() => {
    const items = [
      { label: 'Dashboard', to: '/', icon: Home, active: location.pathname === '/' },
      { label: 'Complaints', to: '/complaints', icon: ClipboardList, active: location.pathname.startsWith('/complaints') && location.pathname !== '/complaints/new' },
    ];

    if (user?.role === 'Student') {
      items.push({ label: 'New Complaint', to: '/complaints/new', icon: FilePlus2, active: location.pathname === '/complaints/new' });
    }

    if (user?.role === 'Warden' || user?.role === 'Admin') {
      items.push({ label: 'Hostel Records', to: '/hostel-records', icon: BedDouble, active: location.pathname === '/hostel-records' });
    }

    if (user?.role === 'Admin') {
      items.push({ label: 'Manage Users', to: '/admin/users', icon: Users2, active: location.pathname === '/admin/users' });
    }

    return items;
  }, [location.pathname, user?.role]);

  const roleAccent = {
    Student: 'Student Panel',
    Warden: 'Warden Panel',
    Maintenance: 'Maintenance Panel',
    Admin: 'Admin Panel',
  }[user?.role] || 'Workspace';

  const RoleIcon = {
    Student: Home,
    Warden: ShieldCheck,
    Maintenance: Wrench,
    Admin: Users2,
  }[user?.role] || Home;

  return (
    <>
      <div
        className={`fixed inset-0 z-30 bg-slate-950/40 transition-opacity lg:hidden ${isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={onClose}
      />
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col bg-slate-800 px-5 py-6 text-slate-100 transition-transform duration-200 lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">{roleAccent}</p>
            <h1 className="mt-2 text-2xl font-semibold text-white">Smart Hostel</h1>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-700 hover:text-white lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-8 rounded-2xl bg-slate-700/70 px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
              <RoleIcon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-white">{user?.role} - {user?.name}</p>
            </div>
          </div>
        </div>

        <nav className="mt-8 space-y-2">
          {navItems.map(({ label, to, icon: Icon, active }) => {
            const className = `flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
              active
                ? 'bg-slate-700 text-white shadow-sm'
                : 'text-slate-300 hover:bg-slate-700/70 hover:text-white'
            }`;

            return (
              <Link key={label} to={to} className={className} onClick={onClose}>
                <Icon className="h-5 w-5" />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto pt-8">
          <button
            onClick={onLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-slate-700/70 hover:text-white"
          >
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </button>
        </div>


      </aside>
    </>
  );
};

const Layout = () => {
  const { user, logout } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        location={location}
        user={user}
        onLogout={handleLogout}
      />

      <div className="lg:pl-72">
        <div className="px-4 py-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="mb-6 flex items-center justify-between lg:hidden">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm"
              >
                <Menu className="h-4 w-4" />
                Menu
              </button>
            </div>

            <Navbar />

            <main className="mt-6 pb-8">
              <Outlet />
            </main>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Layout;
