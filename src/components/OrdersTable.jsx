import { useState } from "react";
import Card from "./Card";
import { orders } from "../data/dashboardData";

const statusStyles = {
  Delivered: "bg-emerald-100 text-emerald-800",
  Pending: "bg-amber-100 text-amber-800",
  Cancelled: "bg-red-100 text-red-800",
};

export default function OrdersTable() {
  const [query, setQuery] = useState("");
  const rows = orders.filter((o) =>
    `${o.id} ${o.customer} ${o.status}`.toLowerCase().includes(query.trim().toLowerCase())
  );

  const search = (
    <input
      type="search"
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      placeholder="Search orders"
      aria-label="Search orders"
      className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm sm:w-56"
    />
  );

  return (
    <Card title="Recent orders" action={search}>
      <div className="overflow-x-auto">
        <table className="w-full whitespace-nowrap text-left text-sm">
          <thead className="text-slate-500">
            <tr>
              {["Order", "Customer", "Amount", "Status"].map((heading) => (
                <th key={heading} className="px-3 py-2 font-medium">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((o) => (
              <tr key={o.id} className="border-t border-slate-100">
                <td className="px-3 py-3">{o.id}</td>
                <td className="px-3 py-3">{o.customer}</td>
                <td className="px-3 py-3 tabular-nums">₹{o.amount.toLocaleString("en-IN")}</td>
                <td className="px-3 py-3">
                  <span className={`rounded-full px-2.5 py-1 text-xs ${statusStyles[o.status]}`}>{o.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {rows.length === 0 && <p className="py-4 text-center text-sm text-slate-500">No orders match your search.</p>}
    </Card>
  );
}
