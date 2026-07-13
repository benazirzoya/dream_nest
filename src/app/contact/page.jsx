"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaPaperPlane, FaArrowLeft, FaCheckCircle } from "react-icons/fa";
import Link from "next/link";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-obsidian-950 text-white flex flex-col selection:bg-gold-400/30 selection:text-gold-400 relative overflow-hidden">
      {/* Cinematic Background Image */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-obsidian-950/80 z-10" />
        <img 
          src="/assets/luxury_resort_sunset_hero.jpg" 
          alt="Background Sunset"
          className="w-full h-full object-cover filter blur-[2px] scale-102"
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
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-cinzel text-xs text-gold-400 tracking-[0.3em] font-semibold uppercase block mb-4"
            >
              GET IN TOUCH
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-serif text-4xl md:text-5xl font-medium tracking-tight text-white mb-4"
            >
              Connect With Our Concierge
            </motion.h1>
            <p className="text-gray-400 font-light text-sm">
              Whether you want to book a bespoke getaway or inquire about property management, our team is available 24/7.
            </p>
          </div>

          {/* Contact Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start mb-20">
            {/* Left Column: Direct Info */}
            <div className="lg:col-span-2 space-y-6">
              <h2 className="font-serif text-2xl font-medium text-white mb-6">
                Our Locations
              </h2>

              <div className="bg-obsidian-900/40 p-6 rounded-2xl border border-gold-400/10 space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gold-400/5 border border-gold-400/20 flex items-center justify-center text-gold-400">
                    <FaPhoneAlt />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold mb-1">Direct Line</p>
                    <p className="text-sm font-cinzel text-gold-400 font-medium">+1 234 567 890</p>
                    <p className="text-[10px] text-gray-400 font-light">Toll-free internationally</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gold-400/5 border border-gold-400/20 flex items-center justify-center text-gold-400">
                    <FaEnvelope />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold mb-1">Concierge Email</p>
                    <p className="text-sm font-cinzel text-gold-400 font-medium">dreamnest@support.com</p>
                    <p className="text-[10px] text-gray-400 font-light">Replies within 1 hour</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gold-400/5 border border-gold-400/20 flex items-center justify-center text-gold-400">
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold mb-1">Headquarters</p>
                    <p className="text-sm text-gray-300 font-light leading-relaxed">
                      100 Golden Dunes Blvd, <br />
                      Palm Jumeirah, Dubai, UAE
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Message Form */}
            <div className="lg:col-span-3">
              <div className="bg-obsidian-900/40 p-8 rounded-2xl border border-gold-400/10 shadow-2xl relative overflow-hidden">
                <AnimatePresence mode="wait">
                  {!submitted ? (
                    <motion.form 
                      key="contact-form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-6"
                    >
                      <div>
                        <label className="block text-[10px] font-cinzel text-gold-400/80 tracking-widest font-semibold uppercase mb-2">
                          Full Name
                        </label>
                        <input 
                          type="text" 
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full bg-obsidian-950/80 border border-gold-400/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-600 focus:border-gold-400/40 focus:outline-none transition-all duration-300 font-light"
                          placeholder="Enter your name"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-cinzel text-gold-400/80 tracking-widest font-semibold uppercase mb-2">
                          Email Address
                        </label>
                        <input 
                          type="email" 
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full bg-obsidian-950/80 border border-gold-400/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-600 focus:border-gold-400/40 focus:outline-none transition-all duration-300 font-light"
                          placeholder="yourname@domain.com"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-cinzel text-gold-400/80 tracking-widest font-semibold uppercase mb-2">
                          Your Inquiry
                        </label>
                        <textarea 
                          rows="5"
                          required
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full bg-obsidian-950/80 border border-gold-400/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-600 focus:border-gold-400/40 focus:outline-none transition-all duration-300 font-light resize-none"
                          placeholder="Tell us about your travel plans or requests..."
                        />
                      </div>

                      <button 
                        type="submit"
                        disabled={loading}
                        className="w-full bg-gold-400 hover:bg-gold-500 text-obsidian-950 font-cinzel text-xs tracking-widest font-bold py-4 rounded-lg flex items-center justify-center gap-2 shadow-lg shadow-gold-400/10 hover:shadow-gold-400/25 transition-all duration-300 disabled:opacity-50"
                      >
                        {loading ? "SENDING MESSAGE..." : <><FaPaperPlane /> TRANSMIT INQUIRY</>}
                      </button>
                    </motion.form>
                  ) : (
                    <motion.div 
                      key="success-message"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center justify-center text-center py-12"
                    >
                      <FaCheckCircle className="text-gold-400 text-5xl mb-6 animate-bounce" />
                      <h3 className="font-serif text-2xl text-white mb-2">Message Transmitted</h3>
                      <p className="text-gray-400 text-sm font-light max-w-sm mb-6">
                        Thank you for contacting our concierge. A dedicated travel designer will reply to you within 1 hour.
                      </p>
                      <button 
                        onClick={() => setSubmitted(false)}
                        className="font-cinzel text-[10px] tracking-widest text-gold-400 border border-gold-400/20 hover:border-gold-400 hover:bg-gold-400/5 px-6 py-3 rounded-lg transition-all duration-300"
                      >
                        SEND ANOTHER MESSAGE
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}
