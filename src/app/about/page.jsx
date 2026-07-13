"use client";

import React from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FaGem, FaGlobe, FaHandshake, FaArrowLeft } from "react-icons/fa";
import Link from "next/link";

export default function AboutPage() {
  const values = [
    {
      icon: <FaGem className="text-2xl text-gold-400" />,
      title: "Uncompromising Quality",
      desc: "Every villa and suite in our collection undergoes a rigorous vetting process to guarantee the highest standard of luxury, privacy, and architectural merit."
    },
    {
      icon: <FaGlobe className="text-2xl text-gold-400" />,
      title: "Global Destinations",
      desc: "From the overwater lagoons of Bora Bora to the caldera cliffs of Santorini, we curate sanctuaries in the world's most sought-after and pristine locations."
    },
    {
      icon: <FaHandshake className="text-2xl text-gold-400" />,
      title: "Bespoke Service",
      desc: "We believe in personalizing every sanctuary experience. Our dedicated local hosts and butlers ensure your stay is tailored precisely to your desires."
    }
  ];

  return (
    <div className="min-h-screen bg-obsidian-950 text-white flex flex-col selection:bg-gold-400/30 selection:text-gold-400 relative overflow-hidden">
      {/* Cinematic Background Image */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-obsidian-950/85 z-10" />
        <img 
          src="/assets/luxury_resort_private_island.jpg" 
          alt="Background Sanctuary"
          className="w-full h-full object-cover filter blur-[3px] scale-105"
        />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />

        {/* Floating Back Button */}
        <div className="max-w-7xl mx-auto px-6 w-full pt-28">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-xs font-cinzel tracking-[0.2em] text-gold-400/75 hover:text-gold-400 bg-obsidian-900/50 border border-gold-400/10 px-4 py-2 rounded-full backdrop-blur-md transition-all duration-300 hover:border-gold-400/30 hover:translate-x-[-4px]"
          >
            <FaArrowLeft /> BACK TO SANCTUARY
          </Link>
        </div>

        <main className="flex-grow max-w-7xl mx-auto px-6 py-12 w-full">
          {/* Hero Section */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-cinzel text-xs text-gold-400 tracking-[0.3em] font-semibold uppercase block mb-4"
            >
              OUR HERITAGE
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-serif text-4xl md:text-6xl font-medium tracking-tight text-white mb-6"
            >
              Whispering Luxury, <br />
              Defining Sanctuary
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-gray-400 leading-relaxed font-light text-base md:text-lg"
            >
              Dream Nest was founded on a simple philosophy: to bridge the gap between architectural masterpieces and discerning guests seeking authentic, private, and cinematic experiences.
            </motion.p>
          </div>

          {/* Narrative & Visual Sections */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-28">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h2 className="font-serif text-3xl font-medium text-white tracking-wide">
                The Dream Nest Difference
              </h2>
              <p className="text-gray-300 leading-relaxed font-light">
                Unlike traditional booking platforms, Dream Nest does not simply list properties. We own, operate, or partner directly with architectural designers to create cohesive, five-star environments. 
              </p>
              <p className="text-gray-300 leading-relaxed font-light">
                Every detail—from the custom lighting templates that create a cinematic atmosphere during sunsets, to the private infinity pool temperature controls—is managed under our strict service guidelines.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-gold-400/10 shadow-2xl shadow-black/60"
            >
              <img 
                src="/assets/resort_island.jpg" 
                alt="Luxury Resort Sanctuary"
                className="w-full h-full object-cover filter brightness-110 contrast-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-transparent to-transparent opacity-50" />
            </motion.div>
          </div>

          {/* Core Values Section */}
          <div className="border-t border-gold-400/10 pt-20 mb-20">
            <h2 className="font-serif text-3xl text-center text-white tracking-wide mb-12">
              Our Pillars of Hospitality
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((val, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-obsidian-900/40 p-8 rounded-2xl border border-gold-400/10 hover:border-gold-400/30 transition-all duration-300 flex flex-col gap-4 shadow-xl"
                >
                  <div className="w-12 h-12 rounded-xl bg-gold-400/5 border border-gold-400/20 flex items-center justify-center">
                    {val.icon}
                  </div>
                  <h3 className="font-cinzel text-gold-400 font-semibold tracking-wider text-sm mt-2">
                    {val.title}
                  </h3>
                  <p className="text-gray-400 font-light text-xs leading-relaxed">
                    {val.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}
