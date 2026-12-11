import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import Card from "./Card";
import { categorySales, monthlyRevenue } from "../data/dashboardData";

const formatRupees = (value) => `₹${value.toLocaleString("en-IN")}`;

export default function Charts() {
  return (
    <>
      <Card title="Monthly revenue">
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={monthlyRevenue}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" />
            <YAxis tickFormatter={(v) => `₹${v / 100000}L`} width={50} />
            <Tooltip formatter={formatRupees} />
            <Line dataKey="revenue" stroke="#0f4c4a" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </Card>
      <Card title="Orders by category">
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={categorySales}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="category" tick={{ fontSize: 12 }} />
            <YAxis width={40} />
            <Tooltip />
            <Bar dataKey="orders" fill="#e8a317" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </>
  );
}
