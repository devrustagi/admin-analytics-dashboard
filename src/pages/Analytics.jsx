import { useState } from "react";

import {
  DollarSign,
  ShoppingCart,
  Users,
  TrendingUp,
  Download,
} from "lucide-react";

import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

import { useDashboardData } from "../context/useDashboardData";

const COLORS = [
  "#3b82f6",
  "#8b5cf6",
  "#10b981",
  "#f59e0b",
  "#ec4899",
  "#06b6d4",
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

const getAmount = (amount) => {
  return Number(String(amount || 0).replace(/[^0-9.]/g, "")) || 0;
};

const getOrderDate = (date) => {
  const parsedDate = new Date(date);
  return Number.isNaN(parsedDate.getTime()) ? null : parsedDate;
};

const formatCurrency = (amount) => {
  return `$${amount.toLocaleString("en-US", {
    maximumFractionDigits: 2,
  })}`;
};

// Only paid, non-cancelled orders contribute to revenue.
const isRevenueEligible = (order) => {
  const payment = String(order.payment || "").trim().toLowerCase();
  const status = String(order.status || "").trim().toLowerCase();

  return payment === "paid" && status !== "cancelled";
};

const getFilteredData = (orders, period) => {
  const groupedData = {};

  orders.forEach((order) => {
    const date = getOrderDate(order.date);

    if (!date) return;

    const year = date.getFullYear();
    const monthIndex = date.getMonth();
    const quarter = Math.floor(monthIndex / 3) + 1;

    let key;
    let label;

    if (period === "Monthly") {
      key = `${year}-${String(monthIndex + 1).padStart(2, "0")}`;
      label = `${date.toLocaleString("en-US", {
        month: "short",
      })} ${year}`;
    } else if (period === "Quarterly") {
      key = `${year}-Q${quarter}`;
      label = `Q${quarter} ${year}`;
    } else {
      key = String(year);
      label = String(year);
    }

    if (!groupedData[key]) {
      groupedData[key] = {
        month: label,
        revenue: 0,
        orders: 0,
      };
    }

    // All orders count towards order volume.
    groupedData[key].orders += 1;

    // Only eligible orders count towards revenue.
    if (isRevenueEligible(order)) {
      groupedData[key].revenue += getAmount(order.amount);
    }
  });

  return Object.entries(groupedData)
    .sort(([keyA], [keyB]) => keyA.localeCompare(keyB))
    .map(([, item]) => item);
};

function Analytics() {
  const [period, setPeriod] = useState("Monthly");

  const { customers, products, orders } = useDashboardData();

  const revenueOrders = orders.filter(isRevenueEligible);

  const totalRevenue = revenueOrders.reduce(
    (total, order) => total + getAmount(order.amount),
    0
  );

  const averageOrderValue =
    revenueOrders.length > 0
      ? totalRevenue / revenueOrders.length
      : 0;

  const chartData = getFilteredData(orders, period);

  // Match existing order names with catalogue product names.
  const productAliases = {
    Headphones: "Wireless Headphones",
    Keyboard: "Mechanical Keyboard",
    Mouse: "Gaming Mouse",
  };

  // Calculate revenue by category using eligible orders only.
  const categoryTotals = {};

  revenueOrders.forEach((order) => {
    const productName =
      productAliases[order.product] || order.product;

    const matchedProduct = products.find(
      (product) =>
        product.name.toLowerCase() === productName.toLowerCase()
    );

    const category = matchedProduct?.category || "Others";

    categoryTotals[category] =
      (categoryTotals[category] || 0) + getAmount(order.amount);
  });

  const categoryData = Object.entries(categoryTotals).map(
    ([name, value], index) => ({
      name,
      value,
      color: COLORS[index % COLORS.length],
    })
  );

  // Calculate top performing products using eligible orders only.
  const productTotals = {};

  revenueOrders.forEach((order) => {
    const name = order.product || "Unknown Product";

    if (!productTotals[name]) {
      productTotals[name] = {
        name,
        sales: 0,
        revenue: 0,
      };
    }

    productTotals[name].sales += 1;
    productTotals[name].revenue += getAmount(order.amount);
  });

  const topProducts = Object.values(productTotals)
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5);

  const stats = [
    {
      title: "Total Revenue",
      value: formatCurrency(totalRevenue),
      change: "Paid, non-cancelled orders",
      icon: DollarSign,
      color: "bg-emerald-500/10 text-emerald-400",
    },
    {
      title: "Total Orders",
      value: orders.length.toLocaleString(),
      change: "All orders",
      icon: ShoppingCart,
      color: "bg-blue-500/10 text-blue-400",
    },
    {
      title: "Total Customers",
      value: customers.length.toLocaleString(),
      change: "Registered customers",
      icon: Users,
      color: "bg-purple-500/10 text-purple-400",
    },
    {
      title: "Average Order Value",
      value: formatCurrency(averageOrderValue),
      change: "Revenue per paid order",
      icon: TrendingUp,
      color: "bg-orange-500/10 text-orange-400",
    },
  ];

  const downloadReport = () => {
    const rows = [
      ["Period", "Revenue", "Orders"],
      ...chartData.map((item) => [
        item.month,
        item.revenue,
        item.orders,
      ]),
    ];

    const csvContent = rows
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `analytics-${period.toLowerCase()}-report.csv`;
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-w-0 space-y-6 text-white sm:space-y-8">
      <header className="relative isolate flex flex-col justify-between gap-5 overflow-hidden rounded-3xl border border-slate-800/80 bg-linear-to-br from-slate-900 via-slate-900 to-blue-950/50 p-5 shadow-xl shadow-black/10 sm:flex-row sm:items-center sm:p-7 lg:p-8">
        <div
          aria-hidden="true"
          className="absolute -right-16 -top-24 -z-10 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl"
        />
        <div className="relative">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-400/15 bg-blue-500/8 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-200">
            <TrendingUp size={14} />
            Business insights
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Analytics Overview
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-400 sm:text-base">
            Track your business performance and growth.
          </p>
        </div>

        <button
          type="button"
          onClick={downloadReport}
          className="dashboard-primary-button relative w-full sm:w-auto"
        >
          <Download size={18} />
          Export Report
        </button>
      </header>

      <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="dashboard-surface dashboard-surface-interactive min-w-0 p-4 sm:p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-slate-400">
                  {stat.title}
                </p>

                <div className={`shrink-0 rounded-xl border border-white/4 p-2.5 ${stat.color}`}>
                  <Icon size={19} strokeWidth={1.9} />
                </div>
              </div>

              <h2 className="mt-5 text-2xl font-semibold tracking-tight tabular-nums text-slate-100">
                {stat.value}
              </h2>

              <p className="mt-2 text-xs leading-5 text-slate-500 sm:text-sm">
                {stat.change}
              </p>
            </div>
          );
        })}
      </div>

      <section className="dashboard-surface flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-slate-100 sm:text-xl">
            Performance Reports
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Analyze revenue and order trends by period.
          </p>
        </div>

        <label className="flex w-full flex-col gap-1.5 sm:w-auto">
          <span className="text-xs font-medium text-slate-500">
            Reporting period
          </span>
          <select
            aria-label="Select report period"
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="dashboard-field w-full cursor-pointer px-3.5 py-3 sm:min-w-44"
          >
            <option value="Monthly">Monthly</option>
            <option value="Quarterly">Quarterly</option>
            <option value="Yearly">Yearly</option>
          </select>
        </label>
      </section>

      <section className="dashboard-surface min-w-0 p-4 sm:p-5 lg:p-6">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold tracking-tight text-slate-100 sm:text-lg">
              Revenue Growth
            </h2>
            <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
              Revenue from paid, non-cancelled orders over time
            </p>
          </div>
          <span className="rounded-lg border border-slate-700/70 bg-slate-800/60 px-2.5 py-1 text-[11px] font-medium text-slate-400">
            {period}
          </span>
        </div>

        <div className="h-64 w-full min-w-0 sm:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 8, right: 4, left: -12, bottom: 0 }}>
              <defs>
                <linearGradient
                  id="analyticsRevenue"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.015} />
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
                  formatCurrency(Number(value)),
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
                fill="url(#analyticsRevenue)"
                activeDot={{ r: 5, strokeWidth: 2, stroke: "#0b1220" }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <div className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-2">
        <section className="dashboard-surface min-w-0 p-4 sm:p-5 lg:p-6">
          <div className="mb-4">
            <h2 className="text-base font-semibold tracking-tight text-slate-100 sm:text-lg">
              Orders Performance
            </h2>
            <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
              All orders over the selected period
            </p>
          </div>

          <div className="h-64 w-full min-w-0 sm:h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 8, right: 4, left: -20, bottom: 0 }}>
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
                  cursor={{ fill: "rgb(148 163 184 / 8%)" }}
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
                  maxBarSize={32}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="dashboard-surface min-w-0 p-4 sm:p-5 lg:p-6">
          <div className="mb-3">
            <h2 className="text-base font-semibold tracking-tight text-slate-100 sm:text-lg">
              Revenue by Category
            </h2>
            <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
              Paid sales distribution across categories
            </p>
          </div>

          <div className="h-64 w-full min-w-0 sm:h-72">
            {categoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius="72%"
                    innerRadius="46%"
                    paddingAngle={4}
                  >
                    {categoryData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>

                  <Tooltip
                    contentStyle={chartTooltipStyle}
                    labelStyle={chartLabelStyle}
                    formatter={(value) => [
                      formatCurrency(Number(value)),
                      "Revenue",
                    ]}
                  />

                  <Legend
                    verticalAlign="bottom"
                    iconType="circle"
                    wrapperStyle={{ color: "#a3afc2", fontSize: 11 }}
                    formatter={(value) => (
                      <span className="text-xs text-slate-300">
                        {value}
                      </span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-700/70 bg-slate-800/60 text-slate-400">
                  <DollarSign size={21} />
                </div>
                <p className="text-sm font-medium text-slate-300">
                  No paid sales available
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Category revenue will appear when paid orders are recorded.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>

      <section className="dashboard-surface p-4 sm:p-5 lg:p-6">
        <div className="mb-4">
          <h2 className="text-base font-semibold tracking-tight text-slate-100 sm:text-lg">
            Top Performing Products
          </h2>
          <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
            Products generating the most paid revenue
          </p>
        </div>

        <div className="space-y-1">
          {topProducts.length > 0 ? (
            topProducts.map((product, index) => (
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

                    <p className="mt-1 text-xs text-slate-500">
                      {product.sales} paid orders
                    </p>
                  </div>
                </div>

                <p className="ml-auto text-sm font-semibold tabular-nums text-emerald-300">
                  {formatCurrency(product.revenue)}
                </p>
              </div>
            ))
          ) : (
            <p className="py-5 text-sm text-slate-500">
              No paid product sales available yet.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}

export default Analytics;
