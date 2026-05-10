"use client";

import { useState } from "react";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";

import {
  Calendar,
  MapPin,
  Wallet,
  Users,
  Sparkles,
} from "lucide-react";

export default function CreateTrip() {
  const [tripName, setTripName] = useState("");

  return (
    <>
      <Sidebar />

      <main className="min-h-screen bg-black text-white p-6 ml-[250px]">
        {/* HEADER */}
        <div className="mb-10">
          <h1 className="text-5xl font-bold mb-3">
            Create New Trip ✈️
          </h1>

          <p className="text-white/60 text-lg">
            Plan your next unforgettable adventure with Miles.
          </p>
        </div>

        {/* MAIN CARD */}
        <div className="max-w-5xl mx-auto bg-white/5 border border-white/10 rounded-[32px] p-8 backdrop-blur-xl">
          <div className="grid md:grid-cols-2 gap-8">
            {/* LEFT */}
            <div className="space-y-6">
              <div>
                <label className="text-white/70 mb-3 block">
                  Trip Name
                </label>

                <input
                  type="text"
                  placeholder="Summer Escape"
                  value={tripName}
                  onChange={(e) => setTripName(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-teal-400"
                />
              </div>

              <div>
                <label className="text-white/70 mb-3 block">
                  Destination
                </label>

                <div className="flex items-center gap-3 bg-black/40 border border-white/10 rounded-2xl px-5 py-4">
                  <MapPin className="text-teal-300" />

                  <input
                    type="text"
                    placeholder="Bali, Indonesia"
                    className="bg-transparent w-full outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-white/70 mb-3 block">
                  Travel Dates
                </label>

                <div className="flex items-center gap-3 bg-black/40 border border-white/10 rounded-2xl px-5 py-4">
                  <Calendar className="text-teal-300" />

                  <input
                    type="date"
                    className="bg-transparent w-full outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-white/70 mb-3 block">
                  Estimated Budget
                </label>

                <div className="flex items-center gap-3 bg-black/40 border border-white/10 rounded-2xl px-5 py-4">
                  <Wallet className="text-teal-300" />

                  <input
                    type="number"
                    placeholder="$2500"
                    className="bg-transparent w-full outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-white/70 mb-3 block">
                  Travelers
                </label>

                <div className="flex items-center gap-3 bg-black/40 border border-white/10 rounded-2xl px-5 py-4">
                  <Users className="text-teal-300" />

                  <input
                    type="number"
                    placeholder="2"
                    className="bg-transparent w-full outline-none"
                  />
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="relative rounded-[32px] overflow-hidden h-[500px]">
              <img
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop"
                alt="travel"
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-black/40" />

              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/10 border border-white/20 backdrop-blur-xl rounded-3xl p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="text-teal-300" />

                    <h2 className="text-2xl font-bold">
                      AI Suggestions
                    </h2>
                  </div>

                  <p className="text-white/80 mb-5">
                    Based on your preferences, Miles recommends:
                  </p>

                  <ul className="space-y-3 text-white/80">
                    <li>• 5 nights luxury stay in Bali</li>
                    <li>• Sunset beach dinner experience</li>
                    <li>• Private island hopping tour</li>
                    <li>• Estimated budget optimization: 18%</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* BUTTONS */}
          <div className="flex flex-col md:flex-row gap-4 mt-10">
            <Link
              href="/itinerary"
              className="bg-teal-500 hover:bg-teal-400 transition px-8 py-4 rounded-full font-semibold inline-block text-center"
            >
              Generate AI Itinerary
            </Link>

            <button className="bg-white/10 hover:bg-white/20 transition px-8 py-4 rounded-full font-semibold border border-white/10">
              Save Draft
            </button>
          </div>
        </div>
      </main>
    </>
  );
}