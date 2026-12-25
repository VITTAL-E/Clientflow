import { Briefcase, IndianRupee, Clock, AlertCircle } from 'lucide-react';

const formatINR = (amount = 0) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

export default function StatsBar({ stats, loading }) {
  const cards = [
    {
      label: 'Active Projects',
      value: stats?.activeProjects ?? 0,
      icon: Briefcase,
      iconBg: 'bg-indigo-50 text-indigo-600',
    },
    {
      label: 'Paid Revenue',
      value: formatINR(stats?.paidRevenue ?? 0),
      icon: IndianRupee,
      iconBg: 'bg-emerald-50 text-emerald-600',
    },
    {
      label: 'Pending Revenue',
      value: formatINR(stats?.pendingRevenue ?? 0),
      icon: Clock,
      iconBg: 'bg-amber-50 text-amber-600',
    },
    {
      label: 'Overdue Invoices',
      value: stats?.overdueCount ?? 0,
      icon: AlertCircle,
      iconBg: 'bg-rose-50 text-rose-600',
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map(({ label, value, icon: Icon, iconBg }) => (
        <div
          key={label}
          className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-white p-5 shadow-xs transition hover:border-slate-300"
        >
          <div>
            <p className="text-xs font-medium text-slate-500">{label}</p>
            {loading ? (
              <div className="mt-2 h-7 w-20 animate-pulse rounded bg-slate-200" />
            ) : (
              <p className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 tabular-nums">
                {value}
              </p>
            )}
          </div>
          <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${iconBg}`}>
            <Icon className="h-5 w-5" />
          </div>
        </div>
      ))}
    </section>
  );
}