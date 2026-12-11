import { activities } from "../data/mockData";

export default function RecentActivity() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5">
      <h2 className="text-base font-bold">Recent activity</h2>
      <ul className="mt-4 space-y-4">
        {activities.map(({ id, user, action, time }) => (
          <li key={id} className="flex items-start gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-soft text-xs font-bold text-brand">
              {user.split(" ").map((n) => n[0]).join("")}
            </span>
            <div className="min-w-0">
              <p className="text-sm">
                <span className="font-bold">{user}</span> {action}
              </p>
              <p className="text-xs text-slate-400">{time}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
