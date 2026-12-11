import { useState } from "react";
import { LayoutDashboard, ShoppingBag, Users, BarChart3, Settings, Menu, X, Bell } from "lucide-react";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Orders", icon: ShoppingBag },
  { label: "Customers", icon: Users },
  { label: "Reports", icon: BarChart3 },
  { label: "Settings", icon: Settings },
];

export default function Topbar({ active, onNavigate }) {
  const [open, setOpen] = useState(false);

  const handleClick = (label) => {
    onNavigate(label);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand text-sm font-extrabold text-white">
            D
          </span>
          <span className="text-lg font-extrabold tracking-tight">Dashly</span>
        </div>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {navItems.map(({ label, icon: Icon }) => (
            <button
              key={label}
              onClick={() => handleClick(label)}
              aria-current={active === label ? "page" : undefined}
              className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                active === label ? "bg-brand-soft text-brand" : "text-slate-500 hover:bg-slate-100 hover:text-ink"
              }`}
            >
              <Icon size={16} />
              {label}
            </button>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <button
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            aria-label="Notifications"
          >
            <Bell size={18} />
          </button>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-xs font-bold text-white">KD</span>
          <button
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="border-t border-slate-100 bg-white px-4 py-2 md:hidden" aria-label="Mobile">
          {navItems.map(({ label, icon: Icon }) => (
            <button
              key={label}
              onClick={() => handleClick(label)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold ${
                active === label ? "bg-brand-soft text-brand" : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Icon size={18} />
              {label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
