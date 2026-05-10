"use client";

import Link from "next/link";
import Sidebar from "@/components/Sidebar";

import {
  Clock,
  MapPin,
  Hotel,
  Utensils,
  Camera,
  Plane,
} from "lucide-react";

export default function ItineraryPage() {
  const itinerary = [
    {
      day: "Day 1",
      title: "Arrival in Bali",
      activities: [
        {
          time: "09:00 AM",
          name: "Airport Pickup",
          icon: Plane,
        },
        {
          time: "12:00 PM",
          name: "Luxury Resort Check-in",
          icon: Hotel,
        },
        {
          time: "06:00 PM",
          name: "Beach Sunset Dinner",
          icon: Utensils,
        },
      ],
    },
    {
      day: "Day 2",
      title: "Island Exploration",
      activities: [
        {
          time: "08:00 AM",
          name: "Private Island Tour",
          icon: MapPin,
        },
        {
          time: "01:00 PM",
          name: "Local Food Experience",
          icon: Utensils,
        },
        {
          time: "05:00 PM",
          name: "Photography Session",
          icon: Camera,
        },
      ],
    },
  ];

  return (
    <>
      <Sidebar />

      <main className="min-h-screen bg-black text-white p-6 ml-[250px]">
        {/* HEADER */}
        <div className="mb-10">
          <h1 className="text-5xl font-bold mb-3">
            AI Generated Itinerary ✨
          </h1>

          <p className="text-white/60 text-lg">
            Personalized travel plan created by Miles AI.
          </p>
        </div>

        {/* HERO CARD */}
        <div className="relative rounded-[40px] overflow-hidden h-[400px] mb-12">
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2000&auto=format&fit=crop"
            alt="Bali"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/50" />

          <div className="absolute bottom-8 left-8">
            <div className="bg-white/10 border border-white/20 backdrop-blur-xl rounded-3xl px-6 py-4 inline-block mb-5">
              <span className="text-teal-300 font-semibold">
                7 Days • Bali • Luxury Escape
              </span>
            </div>

            <h2 className="text-5xl font-bold mb-3">
              Your Dream Journey Awaits
            </h2>

            <p className="text-white/80 max-w-2xl text-lg">
              Carefully curated itinerary with premium stays,
              local experiences, and unforgettable adventures.
            </p>
          </div>
        </div>

        {/* TIMELINE */}
        <div className="space-y-10">
          {itinerary.map((day, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-[32px] p-8"
            >
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-3xl font-bold mb-2">
                    {day.day}
                  </h2>

                  <p className="text-white/60 text-lg">
                    {day.title}
                  </p>
                </div>

                <div className="bg-teal-500/20 text-teal-300 px-5 py-2 rounded-full">
                  Planned by AI
                </div>
              </div>

              <div className="space-y-6">
                {day.activities.map((activity, idx) => {
                  const Icon = activity.icon;

                  return (
                    <div
                      key={idx}
                      className="flex items-center gap-5 bg-black/30 border border-white/10 rounded-3xl p-5"
                    >
                      <div className="w-14 h-14 rounded-2xl bg-teal-500/20 flex items-center justify-center">
                        <Icon className="text-teal-300" />
                      </div>

                      <div className="flex-1">
                        <h3 className="text-xl font-semibold mb-1">
                          {activity.name}
                        </h3>

                        <div className="flex items-center gap-2 text-white/60">
                          <Clock className="w-4 h-4" />
                          <span>{activity.time}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14 flex flex-col md:flex-row gap-4">
          <Link
            href="/budget"
            className="bg-teal-500 hover:bg-teal-400 transition px-8 py-4 rounded-full font-semibold inline-block text-center"
          >
            View Budget Analytics
          </Link>

          <button className="bg-white/10 border border-white/10 hover:bg-white/20 transition px-8 py-4 rounded-full font-semibold">
            Regenerate AI Plan
          </button>
        </div>
      </main>
    </>
  );
}