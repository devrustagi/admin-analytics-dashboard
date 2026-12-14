import { useState } from "react";
import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  ShoppingBag,
  ChartNoAxesCombined,
  Settings,
  LogOut,
  PanelLeft,
  Package,
  X,
} from "lucide-react";

function Sidebar({ open = false, onClose }) {
  const [showLogoutMessage, setShowLogoutMessage] = useState(false);

  const linkStyle = ({ isActive }) =>
    `group relative flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium transition-all duration-200 ${
      isActive
        ? "bg-blue-500/[0.09] text-blue-200 ring-1 ring-inset ring-blue-400/15 before:absolute before:inset-y-2 before:left-0 before:w-[3px] before:rounded-full before:bg-blue-400"
        : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-100"
    }`;

  const handleLogout = () => {
    setShowLogoutMessage(true);
  };

  return (
    <>
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-64 shrink-0 flex-col border-r border-slate-800/70 bg-slate-950/95 px-4 py-5 shadow-2xl shadow-black/30 backdrop-blur-2xl transition-transform duration-300 lg:sticky lg:top-0 lg:z-auto lg:shadow-none lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="mb-9 flex items-center gap-3 border-b border-slate-800/70 px-1 pb-6">
          <div className="rounded-xl bg-linear-to-br from-blue-400 to-indigo-700 p-2.5 shadow-lg shadow-blue-950/40 ring-1 ring-inset ring-white/15">
            <LayoutDashboard size={21} strokeWidth={2.2} className="text-white" />
          </div>

          <div className="min-w-0">
            <p className="truncate text-lg font-bold tracking-tight text-white">
              AdminPanel
            </p>
            <p className="mt-0.5 text-[11px] font-medium tracking-wide text-slate-500">
              BUSINESS DASHBOARD
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1.5" aria-label="Main navigation">
          <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-600">
            Menu
          </p>

          <NavLink to="/" end className={linkStyle} onClick={onClose}>
            <LayoutDashboard size={20} />
            <span>Overview</span>
          </NavLink>

          <NavLink to="/customers" className={linkStyle} onClick={onClose}>
            <Users size={20} />
            <span>Customers</span>
          </NavLink>

          <NavLink to="/orders" className={linkStyle} onClick={onClose}>
            <ShoppingBag size={20} />
            <span>Orders</span>
          </NavLink>

          <NavLink to="/products" className={linkStyle} onClick={onClose}>
            <Package size={20} />
            <span>Products</span>
          </NavLink>

          <NavLink to="/analytics" className={linkStyle} onClick={onClose}>
            <ChartNoAxesCombined size={20} />
            <span>Analytics</span>
          </NavLink>

          <NavLink to="/settings" className={linkStyle} onClick={onClose}>
            <Settings size={20} />
            <span>Settings</span>
          </NavLink>
        </nav>

        {/* Bottom section */}
        <div className="border-t border-slate-800/70 pt-4">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium text-slate-400 transition-all duration-200 hover:bg-rose-500/8 hover:text-rose-300"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>

          <div className="mt-4 flex items-center justify-between px-1">
            <span className="text-[11px] text-slate-600">
              Admin Dashboard v1.0
            </span>

            <PanelLeft size={18} className="text-slate-500" />
          </div>
        </div>
      </aside>

      {/* Logout information dialog */}
      {showLogoutMessage && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/65 p-4 backdrop-blur-md"
          role="presentation"
          onClick={() => setShowLogoutMessage(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="logout-title"
            className="w-full max-w-sm rounded-2xl border border-slate-700/80 bg-slate-900 p-6 shadow-2xl shadow-black/50"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 id="logout-title" className="text-lg font-semibold text-white">
                Logout unavailable
              </h2>

              <button
                type="button"
                onClick={() => setShowLogoutMessage(false)}
                aria-label="Close dialog"
                className="dashboard-icon-button"
              >
                <X size={18} />
              </button>
            </div>

            <p className="text-sm leading-6 text-slate-400">
              This dashboard is currently running in demo mode. A login and
              authentication system is not connected, so logout is not
              available yet.
            </p>

            <button
              type="button"
              onClick={() => setShowLogoutMessage(false)}
              className="dashboard-primary-button mt-6 w-full"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Sidebar;
