export default function ChartCard({ title, subtitle, className = "", children }) {
  return (
    <section className={`rounded-2xl border border-slate-200 bg-white p-5 ${className}`}>
      <h2 className="text-base font-bold">{title}</h2>
      {subtitle && <p className="mt-0.5 text-sm text-slate-500">{subtitle}</p>}
      <div className="mt-4 h-64 sm:h-72">{children}</div>
    </section>
  );
}
