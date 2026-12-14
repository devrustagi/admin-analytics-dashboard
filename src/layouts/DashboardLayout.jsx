import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDashboardData } from "../context/useDashboardData";

function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { storageErrors } = useDashboardData();

  const hasStorageError = Object.values(storageErrors || {}).some(
    (error) => Boolean(error)
  );

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") setSidebarOpen(false);
    };

    document.body.style.overflow = sidebarOpen ? "hidden" : "";
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleEscape);
    };
  }, [sidebarOpen]);

  return (
    <div className="flex min-h-screen w-full overflow-x-hidden bg-transparent">
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 cursor-default bg-slate-950/75 backdrop-blur-sm transition-opacity duration-200 lg:hidden"
        />
      )}

      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="relative min-w-0 w-full flex-1">
        <Navbar
          onMenuClick={() => setSidebarOpen((isOpen) => !isOpen)}
        />

        {hasStorageError && (
          <div
            role="alert"
            className="mx-4 mt-5 rounded-2xl border border-red-500/25 bg-red-500/8 px-4 py-4 text-sm text-red-200 shadow-lg shadow-black/10 sm:mx-6 lg:mx-8"
          >
            <div className="font-semibold tracking-tight">
              Unable to save dashboard changes
            </div>

            <p className="mt-1.5 leading-6 text-red-200/75">
              Your browser storage may be unavailable or full.
              Some changes might not remain after refreshing the page.
            </p>

            <ul className="mt-2 list-inside list-disc space-y-1 text-xs text-red-200/75">
              {Object.entries(storageErrors || {}).map(
                ([key, error]) =>
                  error && (
                    <li key={key}>
                      {key.charAt(0).toUpperCase() + key.slice(1)}: {error}
                    </li>
                  )
              )}
            </ul>
          </div>
        )}

        <section className="mx-auto w-full max-w-[1600px] px-4 pb-8 pt-6 sm:px-6 sm:pb-10 sm:pt-8 lg:px-9 lg:pb-12 lg:pt-9">
          <Outlet />
        </section>
      </main>
    </div>
  );
}

export default DashboardLayout;
