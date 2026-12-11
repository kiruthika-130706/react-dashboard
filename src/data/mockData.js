import { IndianRupee, ShoppingBag, Users, RotateCcw } from "lucide-react";

export const summaryCards = [
  { id: "revenue", title: "Total revenue", value: "₹4,82,300", change: 12.4, icon: IndianRupee },
  { id: "orders", title: "Orders", value: "1,284", change: 8.1, icon: ShoppingBag },
  { id: "customers", title: "New customers", value: "362", change: 3.6, icon: Users },
  { id: "returns", title: "Returns", value: "27", change: -4.2, icon: RotateCcw },
];

export const revenueData = [
  { month: "Jan", revenue: 32000, orders: 210 },
  { month: "Feb", revenue: 41000, orders: 260 },
  { month: "Mar", revenue: 38000, orders: 240 },
  { month: "Apr", revenue: 52000, orders: 310 },
  { month: "May", revenue: 61000, orders: 360 },
  { month: "Jun", revenue: 58000, orders: 345 },
  { month: "Jul", revenue: 73000, orders: 420 },
];

export const categoryData = [
  { name: "Electronics", value: 38 },
  { name: "Clothing", value: 26 },
  { name: "Home", value: 18 },
  { name: "Books", value: 12 },
  { name: "Other", value: 6 },
];

export const activities = [
  { id: 1, user: "Meera ", action: "placed order #1284", time: "2 min ago" },
  { id: 2, user: "Prithika ", action: "updated her profile", time: "18 min ago" },
  { id: 3, user: "kiruthika devi", action: "requested a refund for #1271", time: "1 hr ago" },
  { id: 4, user: "revathi", action: "left a 5-star review", time: "3 hr ago" },
  { id: 5, user: "dhinakaran P", action: "signed up", time: "5 hr ago" },
];

export const orders = [
  { id: "#1284", customer: "Meera ", product: "Wireless headphones", amount: "₹3,499", status: "Delivered" },
  { id: "#1283", customer: "kiruthika devi", product: "Cotton kurta", amount: "₹1,299", status: "Shipped" },
  { id: "#1282", customer: "dhinakaran", product: "Study lamp", amount: "₹849", status: "Pending" },
  { id: "#1281", customer: "Prithika ", product: "Python handbook", amount: "₹650", status: "Delivered" },
  { id: "#1280", customer: "revathi", product: "Smart watch", amount: "₹5,999", status: "Cancelled" },
  { id: "#1279", customer: "annadurai P", product: "Backpack", amount: "₹1,799", status: "Shipped" },
];
