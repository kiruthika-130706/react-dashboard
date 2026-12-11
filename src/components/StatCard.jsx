export default function StatCard({ title, value, change, lowerIsBetter = false }) {
  const isGood = lowerIsBetter ? change < 0 : change > 0;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <p className="text-sm text-slate-500">{title}</p>
      <p className="mt-1 text-2xl font-bold tabular-nums">{value}</p>
      <p className={`mt-2 text-sm ${isGood ? "text-emerald-700" : "text-red-700"}`}>
        {change > 0 ? "+" : ""}
        {change}% from last month
      </p>
    </div>
  );
}
