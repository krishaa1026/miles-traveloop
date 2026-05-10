"use client";

import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import { motion } from "framer-motion";

import {
  MapPin,
  Calendar,
  Wallet,
  Sparkles,
  Plane,
} from "lucide-react";

export default function Dashboard() {
  const trips = [
    {
      place: "Bali Escape",
      date: "12 Jun - 18 Jun",
      budget: "$2,400",
      image:
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200&auto=format&fit=crop",
    },
    {
      place: "Tokyo Adventure",
      date: "2 Jul - 10 Jul",
      budget: "$3,200",
      image:
        "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <>
      <Sidebar />

      <main className="min-h-screen bg-black text-white p-6 ml-[250px]">
        {/* TOP BAR */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between mb-10"
        >
          <div>
            <h1 className="text-4xl font-bold mb-2">
              Welcome back 👋
            </h1>

            <p className="text-white/60">
              Let’s plan your next adventure.
            </p>
          </div>

          <Link
            href="/create-trip"
            className="bg-teal-500 hover:bg-teal-400 transition px-5 py-3 rounded-full font-semibold"
          >
            + New Trip
          </Link>
        </motion.div>

        {/* STATS */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="grid md:grid-cols-3 gap-6 mb-12"
        >
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:scale-105 transition">
            <div className="flex items-center gap-3 mb-4">
              <Plane className="text-teal-300" />

              <h2 className="text-xl font-semibold">
                Trips Planned
              </h2>
            </div>

            <p className="text-5xl font-bold">12</p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:scale-105 transition">
            <div className="flex items-center gap-3 mb-4">
              <Wallet className="text-teal-300" />

              <h2 className="text-xl font-semibold">
                Total Budget
              </h2>
            </div>

            <p className="text-5xl font-bold">$14K</p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:scale-105 transition">
            <div className="flex items-center gap-3 mb-4">
              <MapPin className="text-teal-300" />

              <h2 className="text-xl font-semibold">
                Destinations
              </h2>
            </div>

            <p className="text-5xl font-bold">18</p>
          </div>
        </motion.div>

        {/* AI CARD */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-r from-teal-500 to-cyan-600 rounded-[32px] p-8 mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <Sparkles />

            <h2 className="text-2xl font-bold">
              AI Travel Assistant
            </h2>
          </div>

          <p className="text-white/80 mb-6 max-w-2xl">
            Generate personalized itineraries, discover hidden gems,
            and optimize your travel budget instantly.
          </p>

          <Link
            href="/itinerary"
            className="bg-black px-6 py-3 rounded-full font-semibold inline-block hover:bg-white hover:text-black transition"
          >
            Generate AI Trip
          </Link>
        </motion.div>

        {/* UPCOMING TRIPS */}
        <div>
          <h2 className="text-3xl font-bold mb-8">
            Upcoming Trips
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {trips.map((trip, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.2 }}
              >
                <div className="relative overflow-hidden rounded-[32px] h-[350px] group">
                  <img
                    src={trip.image}
                    alt={trip.place}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                  <div className="absolute bottom-6 left-6">
                    <h3 className="text-3xl font-bold mb-2">
                      {trip.place}
                    </h3>

                    <div className="flex items-center gap-2 text-white/80 mb-2">
                      <Calendar className="w-4 h-4" />
                      <span>{trip.date}</span>
                    </div>

                    <p className="text-teal-300 font-semibold">
                      {trip.budget}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}