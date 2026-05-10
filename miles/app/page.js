"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import {
  MapPin,
  Sparkles,
  Globe,
  Plane,
  ArrowRight,
  Star,
} from "lucide-react";

export default function Home() {
  const destinations = [
    {
      name: "Bali",
      country: "Indonesia",
      image:
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Santorini",
      country: "Greece",
      image:
        "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Tokyo",
      country: "Japan",
      image:
        "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  const features = [
    {
      title: "AI Trip Planning",
      desc: "Generate personalized itineraries instantly with smart AI recommendations.",
      icon: Sparkles,
    },
    {
      title: "Budget Insights",
      desc: "Track your expenses and optimize your travel budget seamlessly.",
      icon: Globe,
    },
    {
      title: "Multi-City Journeys",
      desc: "Plan smooth and organized trips across multiple destinations.",
      icon: Plane,
    },
  ];

  return (
    <main className="bg-black text-white overflow-hidden">
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/10 backdrop-blur-xl bg-black/30">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <h1 className="text-2xl md:text-3xl font-bold tracking-wide">
            Miles
          </h1>

          <div className="hidden md:flex items-center gap-8 text-white/70">
            <a href="#" className="hover:text-white transition">
              Features
            </a>

            <a href="#" className="hover:text-white transition">
              Destinations
            </a>

            <a href="#" className="hover:text-white transition">
              Pricing
            </a>
          </div>

          <Link
            href="/dashboard"
            className="bg-teal-500 hover:bg-teal-400 transition px-5 py-2 rounded-full text-sm font-semibold"
          >
            Start Planning
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative h-screen flex items-center justify-center">
        {/* BACKGROUND */}
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2000&auto=format&fit=crop')",
          }}
        />

        {/* OVERLAYS */}
        <div className="absolute inset-0 bg-black/55" />

        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black" />

        {/* CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center px-6 max-w-5xl pt-32"
        >
          {/* AI BADGE */}
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-lg px-5 py-2 rounded-full mb-8">
            <Sparkles className="w-4 h-4 text-teal-300" />

            <span className="text-sm tracking-wide">
              AI Powered Travel Planning
            </span>
          </div>

          {/* TITLE */}
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Explore More.
            <br />
            Travel Smarter.
          </h1>

          {/* SUBTITLE */}
          <p className="text-lg md:text-xl text-white/75 max-w-2xl mx-auto mb-10">
            Build luxury multi-city itineraries, discover beautiful
            destinations, track budgets, and experience seamless AI-powered
            travel planning with Miles.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/dashboard"
              className="bg-teal-500 hover:bg-teal-400 transition px-8 py-4 rounded-full font-semibold flex items-center gap-2 justify-center"
            >
              Start Planning
              <ArrowRight className="w-5 h-5" />
            </Link>

            <button className="bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-xl transition px-8 py-4 rounded-full font-semibold">
              Explore Destinations
            </button>
          </div>
        </motion.div>
      </section>

      {/* STATS */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            ["10K+", "Trips Planned"],
            ["150+", "Destinations"],
            ["98%", "Happy Travelers"],
            ["24/7", "AI Assistance"],
          ].map(([number, label], index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center backdrop-blur-xl hover:scale-105 transition"
            >
              <h2 className="text-4xl font-bold text-teal-300 mb-2">
                {number}
              </h2>

              <p className="text-white/60">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-4xl md:text-5xl font-bold">
            Trending Destinations
          </h2>

          <button className="text-teal-400 hover:text-teal-300 transition">
            View All
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {destinations.map((place, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="relative h-[450px] overflow-hidden rounded-[32px] group"
            >
              <img
                src={place.image}
                alt={place.name}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              <div className="absolute top-5 right-5 bg-white/10 backdrop-blur-lg px-4 py-2 rounded-full flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />

                <span className="text-sm">4.9</span>
              </div>

              <div className="absolute bottom-6 left-6">
                <div className="flex items-center gap-2 text-white/80 mb-2">
                  <MapPin className="w-4 h-4" />

                  <span>{place.country}</span>
                </div>

                <h3 className="text-4xl font-bold">
                  {place.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold mb-5">
            Why Choose Miles?
          </h2>

          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Everything you need to create unforgettable travel experiences in
            one premium platform.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={index}
                whileHover={{ scale: 1.03 }}
                className="bg-white/5 border border-white/10 rounded-[32px] p-8 backdrop-blur-xl"
              >
                <div className="w-16 h-16 rounded-2xl bg-teal-500/20 flex items-center justify-center mb-6">
                  <Icon className="w-8 h-8 text-teal-300" />
                </div>

                <h3 className="text-2xl font-semibold mb-4">
                  {feature.title}
                </h3>

                <p className="text-white/60 leading-relaxed text-lg">
                  {feature.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>
    </main>
  );
}