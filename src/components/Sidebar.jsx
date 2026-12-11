import { navItems } from "../data/dashboardData";

export default function Sidebar({ isOpen, active, onSelect, onClose }) {
  return (
    <>
      {isOpen && (
        <button aria-label="Close menu" onClick={onClose} className="fixed inset-0 z-20 bg-black/40 lg:hidden" />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-60 bg-brand p-5 text-white transition-all lg:visible lg:translate-x-0 ${
          isOpen ? "visible translate-x-0" : "invisible -translate-x-full"
        }`}
      >
        <p className="mb-8 text-xl font-bold">Store Dashboard</p>
        <nav className="space-y-1">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => onSelect(item.id)}
              className={`block rounded-lg px-3 py-2 ${
                active === item.id ? "bg-white/15 font-semibold text-accent" : "hover:bg-white/10"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </aside>
    </>
  );
}
