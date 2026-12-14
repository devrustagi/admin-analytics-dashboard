import { useState } from "react";
import { Eye, Search, Filter, X } from "lucide-react";
import { useDashboardData } from "../context/useDashboardData";
import { useLocation, useNavigate } from "react-router-dom";

function Orders() {
  const { orders } = useDashboardData();

  const location = useLocation();
  const navigate = useNavigate();

  const isOverview = location.pathname === "/";

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState(null);

  const statusColors = {
    Completed: "border-emerald-400/15 bg-emerald-500/[0.08] text-emerald-300",
    Pending: "border-amber-400/15 bg-amber-500/[0.08] text-amber-300",
    Processing: "border-blue-400/15 bg-blue-500/[0.08] text-blue-300",
    Cancelled: "border-rose-400/15 bg-rose-500/[0.08] text-rose-300",
  };

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      selectedStatus === "All" || order.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  // Show only the latest 5 orders on the Overview page
  const displayedOrders = isOverview
    ? filteredOrders.slice(0, 5)
    : filteredOrders;

  return (
    <div
      className={`min-w-0 ${
        isOverview
          ? "mt-6 rounded-2xl border border-slate-800/80 bg-slate-900/75 p-4 shadow-sm shadow-black/10 sm:mt-8 sm:p-6"
          : "dashboard-surface overflow-hidden p-4 sm:p-5 lg:p-6"
      }`}
    >
      <div
        className={`flex flex-wrap items-center justify-between gap-4 ${
          isOverview ? "mb-6" : "mb-5 border-b border-slate-800/80 pb-5"
        }`}
      >
        <div>
          <h2
            className={`font-semibold tracking-tight text-slate-100 ${
              isOverview ? "text-lg sm:text-xl" : "text-xl sm:text-2xl"
            }`}
          >
            {isOverview ? "Recent Orders" : "Orders"}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            {isOverview
              ? "Latest customer transactions"
              : "Review and monitor customer transactions"}
          </p>
        </div>

        {isOverview && (
          <button
            type="button"
            onClick={() => navigate("/orders")}
            className="dashboard-primary-button"
          >
            View All
          </button>
        )}
      </div>

      {/* Search and Filter */}
      <div
        className={`mb-5 flex flex-col gap-3 sm:flex-row sm:items-center ${
          isOverview ? "sm:gap-4" : "sm:justify-between"
        }`}
      >
        <div className="flex w-full min-w-0 items-center gap-2.5 rounded-xl border border-slate-700/80 bg-slate-950/60 px-3.5 py-3 transition-all focus-within:border-blue-500/70 focus-within:ring-4 focus-within:ring-blue-500/10 sm:max-w-md">
          <Search size={18} className="shrink-0 text-slate-500" />

          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by ID or customer..."
            aria-label="Search orders by ID or customer"
            className="w-full min-w-0 bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
          />
        </div>

        <label className="flex w-full items-center gap-2.5 sm:ml-auto sm:w-auto">
          <Filter size={17} className="shrink-0 text-slate-500" />
          <span className="sr-only">Filter orders by status</span>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            aria-label="Filter orders by status"
            className="dashboard-field w-full cursor-pointer px-3.5 py-3 sm:min-w-44"
          >
            <option value="All">
              All Orders
            </option>
            <option value="Completed">
              Completed
            </option>
            <option value="Pending">
              Pending
            </option>
            <option value="Processing">
              Processing
            </option>
            <option value="Cancelled">
              Cancelled
            </option>
          </select>
        </label>
      </div>

      {/* Orders Table */}
      <div className="overflow-x-auto overscroll-x-contain">
        <table className="w-full min-w-190 text-left">
          <thead>
            <tr className="border-b border-slate-800/80 bg-slate-950/45 text-[10px] uppercase tracking-[0.14em] text-slate-500">
              <th className="px-4 py-3.5 font-semibold sm:px-5">Order ID</th>
              <th className="px-4 py-3.5 font-semibold sm:px-5">Customer</th>
              <th className="px-4 py-3.5 font-semibold sm:px-5">Product</th>
              <th className="px-4 py-3.5 font-semibold sm:px-5">Date</th>
              <th className="px-4 py-3.5 font-semibold sm:px-5">Amount</th>
              <th className="px-4 py-3.5 font-semibold sm:px-5">Status</th>
              <th className="px-4 py-3.5 font-semibold sm:px-5">Action</th>
            </tr>
          </thead>

          <tbody>
            {displayedOrders.length > 0 ? (
              displayedOrders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-slate-800/70 text-sm transition-colors hover:bg-slate-800/30"
                >
                  <td className="px-4 py-4 font-semibold tabular-nums text-blue-300 sm:px-5">
                    {order.id}
                  </td>
                  <td className="px-4 py-4 font-medium text-slate-200 sm:px-5">
                    {order.customer}
                  </td>
                  <td className="px-4 py-4 text-slate-400 sm:px-5">
                    {order.product}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-slate-500 sm:px-5">
                    {order.date}
                  </td>
                  <td className="px-4 py-4 font-semibold tabular-nums text-slate-100 sm:px-5">
                    {order.amount}
                  </td>

                  <td className="px-4 py-4 sm:px-5">
                    <span
                      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-medium ${
                        statusColors[order.status] ||
                        "border-slate-600/50 bg-slate-700/30 text-slate-300"
                      }`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" />
                      {order.status}
                    </span>
                  </td>

                  <td className="px-4 py-4 sm:px-5">
                    <button
                      type="button"
                      onClick={() => setSelectedOrder(order)}
                      aria-label={`View details for order ${order.id}`}
                      title="View order details"
                      className="dashboard-icon-button"
                    >
                      <Eye size={17} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="7"
                  className="px-4 py-14 text-center"
                >
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-700/70 bg-slate-800/60 text-slate-400">
                    <Search size={21} />
                  </div>
                  <p className="font-medium text-slate-200">
                    No orders found
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Try changing your search or status filter.
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-xs text-slate-500 sm:text-sm">
        Showing {displayedOrders.length} of {orders.length} orders
      </p>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/75 p-4 backdrop-blur-md"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-details-title"
            className="my-auto max-h-[calc(100vh-2rem)] w-full max-w-md overflow-y-auto rounded-2xl border border-slate-700/80 bg-slate-900 p-5 shadow-2xl shadow-black/50 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
              <h2
                id="order-details-title"
                className="text-lg font-semibold tracking-tight text-slate-100 sm:text-xl"
              >
                Order Details
              </h2>

              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                aria-label="Close order details"
                className="dashboard-icon-button shrink-0"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4">
              <Detail label="Order ID" value={selectedOrder.id} />
              <Detail label="Customer" value={selectedOrder.customer} />
              <Detail label="Product" value={selectedOrder.product} />
              <Detail label="Order Date" value={selectedOrder.date} />
              <Detail label="Amount" value={selectedOrder.amount} />
              <Detail label="Payment" value={selectedOrder.payment} />

              <div className="flex items-center justify-between gap-4 border-t border-slate-800/80 pt-4">
                <span className="text-sm text-slate-400">
                  Order Status
                </span>
                <span
                  className={`rounded-full border px-2.5 py-1 text-xs font-medium ${
                    statusColors[selectedOrder.status] ||
                    "border-slate-600/50 bg-slate-700/30 text-slate-300"
                  }`}
                >
                  {selectedOrder.status}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedOrder(null)}
              className="dashboard-primary-button mt-5 w-full"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Detail({ label, value }) {
  return (
    <div className="flex flex-col gap-1 border-b border-slate-800/70 pb-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      <span className="text-sm text-slate-400">{label}</span>
      <span className="wrap-break-word text-left text-sm font-medium text-slate-100 sm:text-right">
        {value}
      </span>
    </div>
  );
}

export default Orders;
