import { useState, useEffect, useRef } from "react";
import {
  Search,
  Bell,
  ChevronDown,
  Users,
  Package,
  ShoppingBag,
  LayoutDashboard,
  ChartNoAxesCombined,
  Settings,
  Check,
  X,
  Menu,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDashboardData } from "../context/useDashboardData";

function Navbar({ onMenuClick }) {
  const location = useLocation();
  const navigate = useNavigate();

  const { customers, products, orders } = useDashboardData();

  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "New order received",
      description: "Order #ORD-1025 has been placed.",
      time: "5 minutes ago",
      read: false,
    },
    {
      id: 2,
      title: "New customer registered",
      description: "Rahul Sharma joined your store.",
      time: "25 minutes ago",
      read: false,
    },
    {
      id: 3,
      title: "Product stock updated",
      description: "Wireless Headphones stock was updated.",
      time: "1 hour ago",
      read: true,
    },
    {
      id: 4,
      title: "Order completed",
      description: "Order #ORD-1021 was completed.",
      time: "3 hours ago",
      read: true,
    },
  ]);

  const searchRef = useRef(null);
  const notificationRef = useRef(null);

  const pageTitles = {
    "/": "Overview",
    "/customers": "Customers",
    "/orders": "Orders",
    "/products": "Products",
    "/analytics": "Analytics",
    "/settings": "Settings",
  };

  const currentPage = pageTitles[location.pathname] || "Dashboard";

  // Page search results
  const pageItems = [
    {
      name: "Overview",
      path: "/",
      category: "Page",
      icon: LayoutDashboard,
    },
    {
      name: "Customers",
      path: "/customers",
      category: "Page",
      icon: Users,
    },
    {
      name: "Orders",
      path: "/orders",
      category: "Page",
      icon: ShoppingBag,
    },
    {
      name: "Products",
      path: "/products",
      category: "Page",
      icon: Package,
    },
    {
      name: "Analytics",
      path: "/analytics",
      category: "Page",
      icon: ChartNoAxesCombined,
    },
    {
      name: "Settings",
      path: "/settings",
      category: "Page",
      icon: Settings,
    },
  ];

  // Customer search results
  const customerItems = customers.map((customer) => ({
    name: customer.name,
    searchText: `${customer.email || ""} ${customer.phone || ""}`,
    path: "/customers",
    category: "Customer",
    icon: Users,
  }));

  // Product search results
  const productItems = products.map((product) => ({
    name: product.name,
    searchText: `${product.category || ""}`,
    path: "/products",
    category: "Product",
    icon: Package,
  }));

  // Order search results
  const orderItems = orders.map((order) => ({
    name: order.id,
    searchText: `${order.id} ${order.customer} ${order.product}`,
    path: "/orders",
    category: "Order",
    icon: ShoppingBag,
  }));

  // Combine all search results
  const searchItems = [
    ...pageItems,
    ...customerItems,
    ...productItems,
    ...orderItems,
  ];

  // Ignore #, spaces and hyphens while searching
  const normalize = (value) =>
    String(value).toLowerCase().replace(/[^a-z0-9]/g, "");

  const filteredResults = search.trim()
    ? searchItems.filter((item) => {
        const searchableText = `${item.name} ${item.searchText || ""}`;

        return normalize(searchableText).includes(normalize(search));
      })
    : [];

  const unreadCount = notifications.filter(
    (item) => !item.read
  ).length;

  const openResult = (item) => {
    navigate(item.path);
    setSearch("");
    setShowSearch(false);
  };

  // Mark all notifications as read
  const markAllAsRead = () => {
    setNotifications((previous) =>
      previous.map((item) => ({
        ...item,
        read: true,
      }))
    );
  };

  // Mark individual notification as read
  const markAsRead = (id) => {
    setNotifications((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, read: true } : item
      )
    );
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target)
      ) {
        setShowSearch(false);
      }

      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setShowNotifications(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="sticky top-0 z-30 flex min-w-0 items-center justify-between gap-2 border-b border-slate-800/70 bg-slate-950/75 px-3 py-3 shadow-lg shadow-black/6 backdrop-blur-2xl sm:gap-4 sm:px-6 sm:py-3.5 lg:px-9">
      {/* Page Title */}
      <div className="flex min-w-0 items-center gap-2">
        <button
          type="button"
          onClick={onMenuClick}
          className="dashboard-icon-button shrink-0 lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu size={22} />
        </button>

        <div className="min-w-0">
          <h1 className="truncate text-base font-semibold tracking-tight text-slate-100 sm:text-lg">
            {currentPage}
          </h1>

          <p className="mt-0.5 hidden text-xs text-slate-500 sm:block">
            Welcome back, Admin!
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-4 lg:gap-6">
        {/* Search */}
        <div ref={searchRef} className="relative">
          <div className="flex items-center gap-2 rounded-xl border border-slate-800/80 bg-slate-900/70 px-3 py-2 transition-all duration-200 focus-within:border-blue-500/60 focus-within:bg-slate-900 focus-within:ring-4 focus-within:ring-blue-500/10">
            <Search size={17} className="shrink-0 text-slate-400" />

            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setShowSearch(true);
              }}
              onFocus={() => setShowSearch(true)}
              placeholder="Search..."
              className="w-14 bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500 sm:w-40"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="rounded-md p-0.5 text-slate-500 transition-colors hover:text-white"
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {showSearch && search.trim() && (
            <div className="fixed left-3 right-3 top-16 z-50 overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-900 shadow-2xl shadow-black/40 sm:absolute sm:left-auto sm:right-0 sm:top-14 sm:w-80">
              <div className="border-b border-slate-800/80 px-4 py-3.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Search Results
                </p>
              </div>

              {filteredResults.length > 0 ? (
                <div className="max-h-80 overflow-y-auto p-2">
                  {filteredResults.map((item, index) => {
                    const Icon = item.icon;

                    return (
                      <button
                        key={`${item.category}-${item.name}-${index}`}
                        onClick={() => openResult(item)}
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors duration-150 hover:bg-slate-800/80 focus-visible:bg-slate-800/80"
                      >
                        <div className="rounded-xl bg-blue-500/10 p-2.5 text-blue-300 ring-1 ring-inset ring-blue-400/10">
                          <Icon size={17} />
                        </div>

                        <div>
                          <p className="text-sm font-medium text-white">
                            {item.name}
                          </p>

                          <p className="text-xs text-slate-400">
                            {item.category}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="p-6 text-center">
                  <Search
                    className="mx-auto mb-2 text-slate-500"
                    size={24}
                  />

                  <p className="text-sm text-slate-300">
                    No results found
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    Try another search term.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Notifications */}
        <div ref={notificationRef} className="relative">
          <button
            type="button"
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowSearch(false);
            }}
            className="dashboard-icon-button relative"
            aria-label="Notifications"
          >
            <Bell size={20} />

            {unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full border-2 border-slate-950 bg-rose-500 px-1 text-[10px] font-bold leading-none text-white shadow-sm shadow-rose-950/40">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="fixed left-3 right-3 top-16 z-50 overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-900 shadow-2xl shadow-black/40 sm:absolute sm:left-auto sm:right-0 sm:top-12 sm:w-96">
              <div className="flex items-center justify-between border-b border-slate-800/80 px-4 py-4">
                <div>
                  <h3 className="font-semibold text-white">
                    Notifications
                  </h3>

                  <p className="mt-1 text-xs text-slate-400">
                    {unreadCount} unread notifications
                  </p>
                </div>

                <button
                  type="button"
                  onClick={markAllAsRead}
                  className="rounded-lg px-2 py-1 text-xs font-medium text-blue-300 transition-colors hover:bg-blue-500/10 hover:text-blue-200"
                >
                  Mark all read
                </button>
              </div>

              <div className="max-h-80 overflow-y-auto">
                {notifications.map((item) => (
                  <div
                    key={item.id}
                    className={`flex gap-3 border-b border-slate-800/70 p-4 transition-colors hover:bg-slate-800/50 ${
                      !item.read ? "bg-blue-500/4" : ""
                    }`}
                  >
                    <div className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${item.read ? "bg-slate-700" : "bg-blue-400 shadow-[0_0_10px_rgb(96_165_250/0.45)]"}`} />

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-white">
                        {item.title}
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        {item.description}
                      </p>

                      <p className="mt-2 text-[11px] text-slate-500">
                        {item.time}
                      </p>
                    </div>

                    {!item.read && (
                      <button
                        type="button"
                        onClick={() => markAsRead(item.id)}
                        title="Mark as read"
                        className="dashboard-icon-button h-fit p-1.5"
                      >
                        <Check size={16} />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {notifications.length === 0 && (
                <p className="p-6 text-center text-sm text-slate-400">
                  No notifications yet.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Admin Profile */}
        <div className="flex items-center gap-2.5 border-l border-slate-800/80 pl-2.5 sm:gap-3 sm:pl-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-linear-to-br from-blue-400 to-indigo-600 text-sm font-bold text-white ring-2 ring-slate-800 shadow-md shadow-blue-950/30">
            A
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-100">
              Admin User
            </p>

            <p className="text-xs text-slate-500">
              Administrator
            </p>
          </div>

          <ChevronDown size={16} className="hidden text-slate-400 sm:block" />
        </div>
      </div>
    </header>
  );
}

export default Navbar;
