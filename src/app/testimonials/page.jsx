"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { FaQuoteLeft, FaStar, FaCrown } from "react-icons/fa";

const GUEST_TESTIMONIALS = [
  {
    name: "John Smiths",
    role: "Elite Club Member",
    image: "/assets/John Smiths.jpg",
    rating: 5,
    quote: "Dream Nest isn't just a place to stay; it is a spiritual reconnection with the sea. The service is entirely invisible yet completely present. We will never go anywhere else.",
    location: "London, UK",
    stayed: "Royal Ocean Suite"
  },
  {
    name: "Denny Vance",
    role: "VIP Resident",
    image: "/assets/denny.jpeg",
    rating: 5,
    quote: "Santorini's cliffs are beautiful, but watching the sunset from the volcanic hot tub of the Infinity Villa with a rare sommelier pairing was the highlight of our decade.",
    location: "New York, USA",
    stayed: "Infinity Villa"
  },
  {
    name: "Phuc Mai",
    role: "Luxury Explorer",
    image: "/assets/phucmai.png",
    rating: 5,
    quote: "The private dune penthouse is a masterclass in modern architecture. Landing our helicopter directly on the private helipad and boarding the yacht in minutes was seamless.",
    location: "Singapore",
    stayed: "Sky Beach Residence"
  },
  {
    name: "Lady Beatrice",
    role: "Royal Patron",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80",
    rating: 5,
    quote: "A true sanctuary of peace and discretion. The butler team anticipated every whim before we even formulated the thought. Truly worthy of the highest praise.",
    location: "Monaco",
    stayed: "Moonlight Cottage"
  },
  {
    name: "Lord Sterling",
    role: "Connoisseur",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    rating: 5,
    quote: "Our dining experience was a 7-course Michelin revelation. Having a personal sommelier guide us through rare vintages on our private deck facing the Bora Bora lagoon was sublime.",
    location: "Zürich, Switzerland",
    stayed: "Royal Ocean Suite"
  },
  {
    name: "Samantha Croft",
    role: "Private Jet Member",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
    rating: 5,
    quote: "Spacious luxury fit for royalty. The indoor home theater, fully equipped fitness center, and multi-tier decks facing the ocean are unmatched in design and execution.",
    location: "Los Angeles, USA",
    stayed: "Golden Palm Villa"
  }
];

export default function TestimonialPage() {
  return (
    <div className="bg-obsidian-950 text-gray-200 min-h-screen relative selection:bg-gold-400 selection:text-obsidian-950">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-28 relative z-10">
        
        {/* Dynamic background glow */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gold-400/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0 }}
            className="flex items-center justify-center gap-2 mb-3"
          >
            <span className="font-cinzel text-[10px] tracking-[0.35em] text-gold-400 font-semibold uppercase">
              GUEST DIARIES
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.15 }}
            className="font-serif text-4xl md:text-6xl font-medium tracking-tight mb-6 text-white"
          >
            Voices of the Sanctuary
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="text-gray-400 font-light text-sm md:text-base leading-relaxed"
          >
            Hear from our global patrons who have experienced the absolute luxury, silence, and bespoke details of Dream Nest's signature retreats.
          </motion.p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {GUEST_TESTIMONIALS.map((test, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-obsidian-900/40 backdrop-blur-md border border-gold-400/10 hover:border-gold-400/50 p-8 rounded-2xl flex flex-col justify-between shadow-lg hover:shadow-[0_15px_30px_rgba(212,175,55,0.08)] transition-all duration-300 relative group"
            >
              {/* Quote Mark */}
              <div className="absolute top-6 right-8 text-gold-400/10 group-hover:text-gold-400/25 text-5xl transition-colors duration-300 pointer-events-none">
                <FaQuoteLeft />
              </div>

              <div>
                {/* Rating */}
                <div className="flex gap-1 mb-6">
                  {[...Array(test.rating)].map((_, i) => (
                    <FaStar key={i} className="text-gold-400 text-xs" />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-gray-300 font-light leading-relaxed text-sm md:text-base mb-8 italic">
                  "{test.quote}"
                </p>
              </div>

              {/* Profile Card */}
              <div className="flex items-center gap-4 border-t border-gold-400/10 pt-6 mt-6">
                <img
                  src={test.image}
                  alt={test.name}
                  className="w-14 h-14 rounded-full object-cover border border-gold-400/20 group-hover:border-gold-400/60 transition-colors duration-500"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-cinzel text-sm text-white font-semibold tracking-wide">
                      {test.name}
                    </h3>
                    {test.role.includes("VIP") || test.role.includes("Elite") ? (
                      <FaCrown className="text-gold-400 text-[10px]" />
                    ) : null}
                  </div>
                  <p className="text-[10px] text-gold-400/80 uppercase tracking-widest font-medium mt-0.5">
                    {test.role}
                  </p>
                  <div className="flex items-center gap-1.5 text-[9px] text-gray-500 uppercase tracking-wider mt-1">
                    <span>{test.location}</span>
                    <span>•</span>
                    <span className="text-gray-400">{test.stayed}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </main>

      <Footer />
    </div>
  );
}
