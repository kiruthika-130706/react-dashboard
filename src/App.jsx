import { useState } from "react";
import Sidebar from "./components/Sidebar";
import StatCard from "./components/StatCard";
import Charts from "./components/Charts";
import OrdersTable from "./components/OrdersTable";
import { stats } from "./data/dashboardData";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("overview");

  const handleSelect = (id) => {
    setActive(id);
    setMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Sidebar isOpen={menuOpen} active={active} onSelect={handleSelect} onClose={() => setMenuOpen(false)} />
      <div className="lg:pl-60">
        <header className="sticky top-0 z-10 flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-4 sm:px-6">
          <button onClick={() => setMenuOpen(true)} aria-label="Open menu" className="text-2xl leading-none lg:hidden">
            ☰
          </button>
          <h1 className="text-lg font-bold">Sales overview</h1>
        </header>
        <main className="space-y-6 p-4 sm:p-6">
          <section id="overview" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <StatCard key={stat.title} {...stat} />
            ))}
          </section>
          <section id="analytics" className="grid gap-6 xl:grid-cols-2">
            <Charts />
          </section>
          <section id="orders">
            <OrdersTable />
          </section>
        </main>
      </div>
    </div>
  );
}
