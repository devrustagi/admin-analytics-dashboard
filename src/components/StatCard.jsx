function StatCard({ title, value, change, icon: Icon, color }) {
  return (
    <div className="dashboard-surface dashboard-surface-interactive group min-w-0 p-4 sm:p-5 lg:p-6">

      {/* Card Header */}
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-400">
          {title}
        </p>

        <div className={`rounded-xl p-2.5 ring-1 ring-inset ring-white/4 transition-transform duration-200 group-hover:scale-105 ${color}`}>
          <Icon size={19} strokeWidth={1.9} />
        </div>
      </div>

      {/* Card Value */}
      <h2 className="mt-5 wrap-break-words text-2xl font-semibold tracking-tight text-slate-100 tabular-nums sm:text-3xl">
        {value}
      </h2>

      {/* Card Change */}
      <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs leading-5 sm:text-sm">
        <span className="font-medium text-slate-300">
          {change}
        </span>
      </p>

    </div>
  );
}

export default StatCard;
