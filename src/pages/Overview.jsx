import { useDashboardData } from "../context/useDashboardData";
import Orders from "./Orders";
import StatCard from "../components/StatCard";

import {
  DollarSign,
  ShoppingCart,
  Users,
  Package,
} from "lucide-react";

import {
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// Monthly Revenue Data (Sample Data)
const revenueData = [
  { month: "Jan", revenue: 12000 },
  { month: "Feb", revenue: 18000 },
  { month: "Mar", revenue: 15000 },
  { month: "Apr", revenue: 25000 },
  { month: "May", revenue: 22000 },
  { month: "Jun", revenue: 32000 },
  { month: "Jul", revenue: 28000 },
  { month: "Aug", revenue: 40000 },
  { month: "Sep", revenue: 35000 },
  { month: "Oct", revenue: 48000 },
  { month: "Nov", revenue: 42000 },
  { month: "Dec", revenue: 55000 },
];

// Monthly Orders Data (Sample Data)
const salesData = [
  { month: "Jan", orders: 120 },
  { month: "Feb", orders: 180 },
  { month: "Mar", orders: 150 },
  { month: "Apr", orders: 250 },
  { month: "May", orders: 220 },
  { month: "Jun", orders: 320 },
  { month: "Jul", orders: 280 },
  { month: "Aug", orders: 400 },
  { month: "Sep", orders: 350 },
  { month: "Oct", orders: 480 },
  { month: "Nov", orders: 420 },
  { month: "Dec", orders: 550 },
];

// Top Selling Products (Sample Data)
const topProducts = [
  {
    name: "Wireless Headphones",
    category: "Electronics",
    sold: 245,
    revenue: "$12,250",
  },
  {
    name: "Smart Watch",
    category: "Accessories",
    sold: 189,
    revenue: "$9,450",
  },
  {
    name: "Gaming Mouse",
    category: "Electronics",
    sold: 156,
    revenue: "$4,680",
  },
  {
    name: "Mechanical Keyboard",
    category: "Accessories",
    sold: 132,
    revenue: "$6,600",
  },
];

// Recent Activity (Sample Data)
const recentActivities = [
  {
    title: "New order received",
    detail: "Order #ORD-1025 was placed",
    time: "5 minutes ago",
    color: "bg-blue-500",
  },
  {
    title: "New customer registered",
    detail: "Rahul Sharma joined your store",
    time: "25 minutes ago",
    color: "bg-emerald-500",
  },
  {
    title: "Product stock updated",
    detail: "Wireless Headphones stock updated",
    time: "1 hour ago",
    color: "bg-purple-500",
  },
  {
    title: "Order completed",
    detail: "Order #ORD-1021 was delivered",
    time: "3 hours ago",
    color: "bg-orange-500",
  },
];

const chartTooltipStyle = {
  backgroundColor: "#0b1220",
  border: "1px solid rgb(51 65 85 / 80%)",
  borderRadius: "14px",
  color: "#f8fafc",
  boxShadow: "0 16px 40px rgb(0 0 0 / 35%)",
};

const chartLabelStyle = {
  color: "#cbd5e1",
  marginBottom: 4,
  fontWeight: 600,
};

// Check whether an order contributes to revenue.
const isRevenueEligible = (order) => {
  const payment = String(order.payment || "").trim().toLowerCase();
  const status = String(order.status || "").trim().toLowerCase();

  return payment === "paid" && status !== "cancelled";
};

function Overview() {
  // Get shared data from Context
  const { customers, products, orders } = useDashboardData();

  // Calculate revenue from paid, non-cancelled orders only.
  const totalRevenue = orders
    .filter(isRevenueEligible)
    .reduce((total, order) => {
      const amount = Number(
        String(order.amount || 0).replace(/[^0-9.]/g, "")
      );

      return total + amount;
    }, 0);

  // Format revenue
  const formatCurrency = (amount) =>
    `$${amount.toLocaleString("en-US")}`;

  return (
    <div className="min-w-0 space-y-6 sm:space-y-8">
      <header className="relative isolate overflow-hidden rounded-3xl border border-slate-800/80 bg-linear-to-br from-slate-900 via-slate-900 to-blue-950/50 p-5 shadow-xl shadow-black/10 sm:p-7 lg:p-8">
        <div
          aria-hidden="true"
          className="absolute -right-16 -top-24 -z-10 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl"
        />
        <div className="relative max-w-3xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-400/15 bg-blue-500/8 px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_10px_rgb(96_165_250/0.6)]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-200">
              Business snapshot
            </span>
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Dashboard Overview
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
            Here's what's happening with your business today.
          </p>
        </div>
      </header>

      {/* Statistics Cards */}
      <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Revenue"
          value={formatCurrency(totalRevenue)}
          change="Paid, non-cancelled orders"
          icon={DollarSign}
          color="bg-emerald-500/10 text-emerald-400"
        />

        <StatCard
          title="Total Orders"
          value={orders.length.toLocaleString()}
          change="All orders"
          icon={ShoppingCart}
          color="bg-blue-500/10 text-blue-400"
        />

        <StatCard
          title="Total Customers"
          value={customers.length.toLocaleString()}
          change="Registered customers"
          icon={Users}
          color="bg-purple-500/10 text-purple-400"
        />

        <StatCard
          title="Total Products"
          value={products.length.toLocaleString()}
          change="Available products"
          icon={Package}
          color="bg-orange-500/10 text-orange-400"
        />
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-2">
        <section className="dashboard-surface min-w-0 p-4 sm:p-5 lg:p-6">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold tracking-tight text-slate-100 sm:text-lg">
                Revenue Analytics
              </h2>
              <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
                Monthly revenue performance (sample data)
              </p>
            </div>
            <span className="shrink-0 rounded-lg border border-slate-700/70 bg-slate-800/60 px-2.5 py-1 text-[11px] font-medium text-slate-400">
              Jan — Dec
            </span>
          </div>

          <div className="h-64 w-full min-w-0 sm:h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 8, right: 4, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient
                    id="revenueColor"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="5%"
                      stopColor="#3b82f6"
                      stopOpacity={0.38}
                    />
                    <stop
                      offset="95%"
                      stopColor="#3b82f6"
                      stopOpacity={0.015}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 5"
                  stroke="#253247"
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#8492a8", fontSize: 11 }}
                  tickMargin={10}
                  minTickGap={12}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#8492a8", fontSize: 11 }}
                  tickFormatter={(value) => `$${value / 1000}k`}
                  width={48}
                />
                <Tooltip
                  cursor={{ stroke: "#52627a", strokeDasharray: "4 4" }}
                  contentStyle={chartTooltipStyle}
                  labelStyle={chartLabelStyle}
                  formatter={(value) => [
                    `$${Number(value).toLocaleString("en-US")}`,
                    "Revenue",
                  ]}
                />
                <Legend
                  verticalAlign="top"
                  align="right"
                  height={28}
                  iconType="circle"
                  wrapperStyle={{ color: "#a3afc2", fontSize: 11 }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#60a5fa"
                  strokeWidth={2.5}
                  fill="url(#revenueColor)"
                  activeDot={{ r: 5, strokeWidth: 2, stroke: "#0b1220" }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="dashboard-surface min-w-0 p-4 sm:p-5 lg:p-6">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold tracking-tight text-slate-100 sm:text-lg">
                Sales Analytics
              </h2>
              <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
                Monthly order volume (sample data)
              </p>
            </div>
            <span className="shrink-0 rounded-lg border border-slate-700/70 bg-slate-800/60 px-2.5 py-1 text-[11px] font-medium text-slate-400">
              12 months
            </span>
          </div>

          <div className="h-64 w-full min-w-0 sm:h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesData} margin={{ top: 8, right: 4, left: -20, bottom: 0 }}>
                <CartesianGrid
                  strokeDasharray="3 5"
                  stroke="#253247"
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#8492a8", fontSize: 11 }}
                  tickMargin={10}
                  minTickGap={12}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#8492a8", fontSize: 11 }}
                  width={40}
                />
                <Tooltip
                  cursor={{ fill: "rgb(148 163 184 / 7%)" }}
                  contentStyle={chartTooltipStyle}
                  labelStyle={chartLabelStyle}
                />
                <Legend
                  verticalAlign="top"
                  align="right"
                  height={28}
                  iconType="circle"
                  wrapperStyle={{ color: "#a3afc2", fontSize: 11 }}
                />
                <Bar
                  dataKey="orders"
                  fill="#8b7cf6"
                  radius={[5, 5, 0, 0]}
                  maxBarSize={28}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-2">
        <section className="dashboard-surface min-w-0 p-4 sm:p-5 lg:p-6">
          <div className="mb-5">
            <h2 className="text-base font-semibold tracking-tight text-slate-100 sm:text-lg">
              Top Selling Products
            </h2>
            <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
              Best performing products this month (sample data)
            </p>
          </div>

          <div className="space-y-1">
            {topProducts.map((product, index) => (
              <div
                key={product.name}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border-b border-slate-800/70 px-2 py-3.5 transition-colors last:border-0 last:pb-1 hover:bg-slate-800/25 sm:px-3"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/10 bg-blue-500/8 text-sm font-semibold text-blue-300">
                    {index + 1}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-100">
                      {product.name}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {product.category}
                    </p>
                  </div>
                </div>

                <div className="ml-auto text-right">
                  <p className="text-sm font-semibold tabular-nums text-slate-100">
                    {product.revenue}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {product.sold} sold
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="dashboard-surface min-w-0 p-4 sm:p-5 lg:p-6">
          <div className="mb-5">
            <h2 className="text-base font-semibold tracking-tight text-slate-100 sm:text-lg">
              Recent Activity
            </h2>
            <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
              Latest updates from your store (sample data)
            </p>
          </div>

          <div className="space-y-1">
            {recentActivities.map((activity, index) => (
              <div
                key={index}
                className="flex gap-3 rounded-xl px-2 py-3 transition-colors hover:bg-slate-800/25 sm:gap-4 sm:px-3"
              >
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-700/70 bg-slate-800/60">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${activity.color}`}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-slate-100">
                    {activity.title}
                  </p>
                  <p className="mt-1 text-sm leading-5 text-slate-400">
                    {activity.detail}
                  </p>
                  <p className="mt-1.5 text-xs text-slate-500">
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Recent Orders */}
      <Orders />
    </div>
  );
}

export default Overview;
