"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  PlusCircle,
  Sparkles,
  Wallet,
} from "lucide-react";

export default function Sidebar() {
  return (
    <div className="fixed left-0 top-0 h-screen w-[250px] bg-black border-r border-white/10 p-6">
      {/* LOGO */}
      <div className="mb-14">
        <h1 className="text-3xl font-bold text-white">
          Miles
        </h1>

        <p className="text-white/50 text-sm mt-1">
          AI Travel Planner
        </p>
      </div>

      {/* NAVIGATION */}
      <div className="space-y-4">
        <Link
          href="/dashboard"
          className="flex items-center gap-3 bg-white/5 hover:bg-white/10 transition p-4 rounded-2xl text-white"
        >
          <LayoutDashboard />
          Dashboard
        </Link>

        <Link
          href="/create-trip"
          className="flex items-center gap-3 bg-white/5 hover:bg-white/10 transition p-4 rounded-2xl text-white"
        >
          <PlusCircle />
          Create Trip
        </Link>

        <Link
          href="/itinerary"
          className="flex items-center gap-3 bg-white/5 hover:bg-white/10 transition p-4 rounded-2xl text-white"
        >
          <Sparkles />
          AI Itinerary
        </Link>

        <Link
          href="/budget"
          className="flex items-center gap-3 bg-white/5 hover:bg-white/10 transition p-4 rounded-2xl text-white"
        >
          <Wallet />
          Budget Analytics
        </Link>
      </div>
    </div>
  );
}