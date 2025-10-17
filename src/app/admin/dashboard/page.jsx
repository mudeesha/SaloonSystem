"use client";

import StatsCard from "../components/StatsCard";
import { Users, ShoppingBag, DollarSign, BarChart } from "lucide-react";

export default function DashboardPage() {
  const stats = [
    { title: "Total Users", value: "1,245", icon: Users },
    { title: "Total Orders", value: "342", icon: ShoppingBag },
    { title: "Revenue", value: "$24,560", icon: DollarSign },
    { title: "Growth", value: "12.5%", icon: BarChart },
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold">Dashboard Overview</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s) => (
          <StatsCard key={s.title} {...s} />
        ))}
      </div>

      <div className="mt-10">
        <p className="text-muted-foreground">
          Welcome to your admin dashboard. You can manage users, view revenue,
          and track performance here.
        </p>
      </div>
    </div>
  );
}
