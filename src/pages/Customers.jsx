import { useState } from "react";
import { useDashboardData } from "../context/useDashboardData";

import {
  Search,
  Users,
  UserCheck,
  UserX,
  Eye,
  X,
  Mail,
  Phone,
  ShoppingBag,
  Wallet,
  CalendarDays,
  Filter,
} from "lucide-react";

function Customers() {
  const { customers } = useDashboardData();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const activeCount = customers.filter(
    (customer) => customer.status === "Active"
  ).length;

  const inactiveCount = customers.filter(
    (customer) => customer.status === "Inactive"
  ).length;

  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch =
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      selectedStatus === "All" ||
      customer.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-w-0 space-y-6 sm:space-y-8">
      <header className="relative isolate flex flex-col justify-between gap-5 overflow-hidden rounded-3xl border border-slate-800/80 bg-linear-to-br from-slate-900 via-slate-900 to-blue-950/50 p-5 shadow-xl shadow-black/10 sm:flex-row sm:items-center sm:p-7 lg:p-8">
        <div
          aria-hidden="true"
          className="absolute -right-16 -top-24 -z-10 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl"
        />
        <div className="relative">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-400/15 bg-blue-500/8 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-200">
            <Users size={14} />
            Customer insights
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Customers
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-400 sm:text-base">
            Manage and monitor your customers.
          </p>
        </div>

        <div className="relative inline-flex w-fit items-center gap-3 rounded-2xl border border-slate-700/70 bg-slate-950/45 px-4 py-3 shadow-inner shadow-black/10">
          <div className="rounded-xl bg-blue-500/10 p-2 text-blue-300">
            <Users size={18} />
          </div>
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
              Total registered
            </p>
            <p className="mt-0.5 text-lg font-semibold tabular-nums text-slate-100">
              {customers.length}
            </p>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <CustomerCard
          title="Total Customers"
          value={customers.length}
          icon={Users}
          color="blue"
          description="All registered customers"
        />

        <CustomerCard
          title="Active Customers"
          value={activeCount}
          icon={UserCheck}
          color="emerald"
          description="Currently active customers"
        />

        <CustomerCard
          title="Inactive Customers"
          value={inactiveCount}
          icon={UserX}
          color="orange"
          description="Currently inactive customers"
        />
      </div>

      <div className="dashboard-surface overflow-hidden">
        <div className="flex flex-col gap-4 border-b border-slate-800/80 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5 lg:px-6 lg:py-5">
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-slate-100">
              All Customers
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Customer information and activity
            </p>
          </div>
          <span className="inline-flex w-fit items-center rounded-full border border-slate-700/70 bg-slate-800/50 px-3 py-1.5 text-xs font-medium text-slate-300">
            {filteredCustomers.length} shown
          </span>
        </div>

        <div className="flex flex-col gap-3 border-b border-slate-800/80 bg-slate-950/20 p-4 sm:flex-row sm:items-center sm:p-5 lg:px-6">
          <div className="flex w-full min-w-0 items-center gap-3 rounded-xl border border-slate-700/80 bg-slate-950/60 px-3.5 py-3 transition-all focus-within:border-blue-500/70 focus-within:ring-4 focus-within:ring-blue-500/10 sm:max-w-md">
            <Search size={18} className="shrink-0 text-slate-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search name or email..."
              aria-label="Search customers by name or email"
              className="w-full min-w-0 bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
            />
          </div>

          <label className="flex w-full items-center gap-2.5 sm:ml-auto sm:w-auto">
            <Filter size={17} className="shrink-0 text-slate-500" />
            <span className="sr-only">Filter customers by status</span>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              aria-label="Filter customers by status"
              className="dashboard-field w-full cursor-pointer px-3.5 py-3 sm:min-w-44"
            >
              <option value="All">All Customers</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </label>
        </div>

        <div className="overflow-x-auto overscroll-x-contain">
          <table className="w-full min-w-190 text-left">
            <thead>
              <tr className="bg-slate-950/45 text-[10px] uppercase tracking-[0.14em] text-slate-500">
                <th className="px-5 py-3.5 font-semibold sm:px-6">Customer</th>
                <th className="px-5 py-3.5 font-semibold sm:px-6">Phone</th>
                <th className="px-5 py-3.5 font-semibold sm:px-6">Orders</th>
                <th className="px-5 py-3.5 font-semibold sm:px-6">Total Spent</th>
                <th className="px-5 py-3.5 font-semibold sm:px-6">Status</th>
                <th className="px-5 py-3.5 text-center font-semibold sm:px-6">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredCustomers.length > 0 ? (
                filteredCustomers.map((customer) => (
                  <tr
                    key={customer.id}
                    className="border-t border-slate-800/70 text-sm transition-colors hover:bg-slate-800/30"
                  >
                    <td className="px-5 py-4 sm:px-6">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/10 bg-linear-to-br from-blue-500/15 to-indigo-500/10 text-sm font-semibold text-blue-200">
                          {customer.name
                            .split(" ")
                            .map((word) => word[0])
                            .join("")}
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-slate-100">
                            {customer.name}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500">
                            {customer.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-slate-400 sm:px-6">
                      {customer.phone}
                    </td>

                    <td className="px-5 py-4 font-medium tabular-nums text-slate-300 sm:px-6">
                      {customer.orders}
                    </td>

                    <td className="px-5 py-4 font-semibold tabular-nums text-slate-100 sm:px-6">
                      {customer.spent}
                    </td>

                    <td className="px-5 py-4 sm:px-6">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-xs font-medium ${
                          customer.status === "Active"
                            ? "border-emerald-400/15 bg-emerald-500/8 text-emerald-300"
                            : "border-orange-400/15 bg-orange-500/8 text-orange-300"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            customer.status === "Active"
                              ? "bg-emerald-400"
                              : "bg-orange-400"
                          }`}
                        />
                        {customer.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-center sm:px-6">
                      <button
                        type="button"
                        onClick={() => setSelectedCustomer(customer)}
                        title="View customer"
                        aria-label={`View ${customer.name}`}
                        className="dashboard-icon-button"
                      >
                        <Eye size={17} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-6 py-14 text-center">
                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-700/70 bg-slate-800/60 text-slate-400">
                      <Users size={22} />
                    </div>
                    <p className="font-medium text-slate-200">
                      No customers found
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Try changing your search or filter.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-800/80 px-4 py-3.5 sm:px-6">
          <p className="text-xs text-slate-500 sm:text-sm">
            Showing{" "}
            <span className="font-semibold tabular-nums text-slate-200">
              {filteredCustomers.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold tabular-nums text-slate-200">
              {customers.length}
            </span>{" "}
            customers
          </p>
        </div>
      </div>

      {selectedCustomer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/75 p-4 backdrop-blur-md"
          onClick={() => setSelectedCustomer(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="customer-details-title"
            className="my-auto max-h-[calc(100vh-2rem)] w-full max-w-md overflow-y-auto rounded-2xl border border-slate-700/80 bg-slate-900 shadow-2xl shadow-black/50"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-800/80 p-5 sm:p-6">
              <div>
                <h3
                  id="customer-details-title"
                  className="text-lg font-semibold tracking-tight text-slate-100"
                >
                  Customer Details
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  Complete customer information
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCustomer(null)}
                aria-label="Close customer details"
                className="dashboard-icon-button shrink-0"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex flex-col items-center border-b border-slate-800/80 px-5 py-6 sm:px-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-400/15 bg-linear-to-br from-blue-500/15 to-indigo-500/10 text-xl font-semibold text-blue-200">
                {selectedCustomer.name
                  .split(" ")
                  .map((word) => word[0])
                  .join("")}
              </div>

              <h4 className="mt-3 text-lg font-semibold text-slate-100">
                {selectedCustomer.name}
              </h4>

              <p className="mt-1 text-sm text-slate-400">
                {selectedCustomer.email}
              </p>

              <span
                className={`mt-3 rounded-full border px-3 py-1 text-xs font-medium ${
                  selectedCustomer.status === "Active"
                    ? "border-emerald-400/15 bg-emerald-500/8 text-emerald-300"
                    : "border-orange-400/15 bg-orange-500/8 text-orange-300"
                }`}
              >
                {selectedCustomer.status}
              </span>
            </div>

            <div className="space-y-4 p-5 sm:p-6">
              <CustomerDetail
                icon={Mail}
                label="Email Address"
                value={selectedCustomer.email}
              />
              <CustomerDetail
                icon={Phone}
                label="Phone Number"
                value={selectedCustomer.phone}
              />
              <CustomerDetail
                icon={ShoppingBag}
                label="Total Orders"
                value={selectedCustomer.orders}
              />
              <CustomerDetail
                icon={Wallet}
                label="Total Spent"
                value={selectedCustomer.spent}
              />
              <CustomerDetail
                icon={CalendarDays}
                label="Joined Date"
                value={selectedCustomer.joined}
              />
            </div>

            <div className="border-t border-slate-800/80 p-5 sm:p-6">
              <button
                type="button"
                onClick={() => setSelectedCustomer(null)}
                className="dashboard-primary-button w-full"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function CustomerCard({ title, value, icon: Icon, color, description }) {
  const colors = {
    blue: "border-blue-400/10 bg-blue-500/[0.08] text-blue-300",
    emerald: "border-emerald-400/10 bg-emerald-500/[0.08] text-emerald-300",
    orange: "border-orange-400/10 bg-orange-500/[0.08] text-orange-300",
  };

  return (
    <div className="dashboard-surface dashboard-surface-interactive min-w-0 p-4 sm:p-5 lg:p-6">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-400">{title}</p>
        <div className={`rounded-xl border p-2.5 ring-1 ring-inset ring-white/3 ${colors[color]}`}>
          <Icon size={19} strokeWidth={1.9} />
        </div>
      </div>

      <h3 className="mt-5 text-3xl font-semibold tracking-tight text-slate-100 tabular-nums">
        {value}
      </h3>

      <p className="mt-2 text-xs leading-5 text-slate-500">{description}</p>
    </div>
  );
}

function CustomerDetail({ icon: Icon, label, value }) {
  return (
    <div className="flex flex-col gap-2 border-b border-slate-800/70 pb-3 last:border-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      <div className="flex items-center gap-3">
        <div className="rounded-lg border border-slate-700/70 bg-slate-800/70 p-2">
          <Icon size={16} className="text-slate-400" />
        </div>
        <span className="text-sm text-slate-400">{label}</span>
      </div>

      <span className="break-all text-left text-sm font-medium text-slate-100 sm:max-w-[58%] sm:text-right">
        {value}
      </span>
    </div>
  );
}

export default Customers;
