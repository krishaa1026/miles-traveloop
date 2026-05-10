"use client";

import Sidebar from "@/components/Sidebar";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import {
  Wallet,
  TrendingUp,
  Plane,
  Hotel,
  Utensils,
} from "lucide-react";

export default function BudgetPage() {
  const data = [
    { name: "Flights", value: 1200 },
    { name: "Hotels", value: 1800 },
    { name: "Food", value: 700 },
    { name: "Activities", value: 900 },
  ];

  const COLORS = [
    "#14b8a6",
    "#06b6d4",
    "#0ea5e9",
    "#38bdf8",
  ];

  return (
    <>
      <Sidebar />

      <main className="min-h-screen bg-black text-white p-6 ml-[250px]">
        {/* HEADER */}
        <div className="mb-10">
          <h1 className="text-5xl font-bold mb-3">
            Budget Analytics 💰
          </h1>

          <p className="text-white/60 text-lg">
            Smart travel expense insights powered by Miles AI.
          </p>
        </div>

        {/* TOP STATS */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white/5 border border-white/10 rounded-[32px] p-6">
            <div className="flex items-center gap-3 mb-4">
              <Wallet className="text-teal-300" />

              <h2 className="text-xl font-semibold">
                Total Budget
              </h2>
            </div>

            <p className="text-5xl font-bold">$4,600</p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-[32px] p-6">
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="text-teal-300" />

              <h2 className="text-xl font-semibold">
                Savings Found
              </h2>
            </div>

            <p className="text-5xl font-bold">18%</p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-[32px] p-6">
            <div className="flex items-center gap-3 mb-4">
              <Plane className="text-teal-300" />

              <h2 className="text-xl font-semibold">
                Trip Duration
              </h2>
            </div>

            <p className="text-5xl font-bold">7 Days</p>
          </div>
        </div>

        {/* MAIN GRID */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* CHART */}
          <div className="bg-white/5 border border-white/10 rounded-[32px] p-8">
            <h2 className="text-3xl font-bold mb-8">
              Expense Breakdown
            </h2>

            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    outerRadius={120}
                    dataKey="value"
                    label
                  >
                    {data.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>

                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* INSIGHTS */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-teal-500 to-cyan-600 rounded-[32px] p-8">
              <h2 className="text-3xl font-bold mb-5">
                AI Budget Insights
              </h2>

              <ul className="space-y-4 text-white/90 text-lg">
                <li>
                  • Booking flights 2 weeks earlier can save 12%
                </li>

                <li>
                  • Luxury resort package includes free breakfast
                </li>

                <li>
                  • Local transport pass reduces daily costs
                </li>

                <li>
                  • Best exchange rates available nearby
                </li>
              </ul>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8">
              <h2 className="text-3xl font-bold mb-6">
                Expense Categories
              </h2>

              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Plane className="text-teal-300" />
                    <span>Flights</span>
                  </div>

                  <span>$1200</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Hotel className="text-teal-300" />
                    <span>Hotels</span>
                  </div>

                  <span>$1800</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Utensils className="text-teal-300" />
                    <span>Food</span>
                  </div>

                  <span>$700</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}