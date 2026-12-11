import { TrendingUp, TrendingDown } from "lucide-react";

export default function SummaryCard({ title, value, change, icon: Icon }) {
  const positive = change >= 0;
  const Trend = positive ? TrendingUp : TrendingDown;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between">
        <p className="text-sm font-semibold text-slate-500">{title}</p>
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-soft text-brand">
          <Icon size={18} />
        </span>
      </div>
      <p className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">{value}</p>
      <p className={`mt-2 flex items-center gap-1 text-sm font-semibold ${positive ? "text-emerald-600" : "text-rose-600"}`}>
        <Trend size={15} />
        {positive ? "+" : ""}
        {change}%
        <span className="font-medium text-slate-400">vs last month</span>
      </p>
    </div>
  );
}
