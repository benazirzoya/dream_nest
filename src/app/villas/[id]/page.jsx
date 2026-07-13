"use client";

import React, { useEffect, useState, use } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";
import { FaCrown, FaCalendarAlt, FaStar, FaWifi, FaInfinity, FaTv, FaCocktail, FaDumbbell } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const LUXURY_ADDONS = [
  { id: "yacht-cruise", name: "Sunset Yacht Cruise", price: 950, icon: "⛵" },
  { id: "heli-transfer", name: "Airport Heli-Transfer", price: 650, icon: "🚁" },
  { id: "michelin-dining", name: "Michelin Private Chef", price: 450, icon: "🍽️" },
  { id: "spa-ritual", name: "Couple Ocean Spa", price: 300, icon: "💆" }
];

const SIGNATURE_DETAILS = {
  "royal-ocean-suite": {
    title: "Royal Ocean Suite",
    tagline: "Unparalleled ocean-front majesty",
    price: 1800,
    video: "/assets/DMR.mp4",
    description: "Suspended directly over the crystal Bora Bora lagoon. Enjoy sliding floor-to-ceiling glass walls, a private overwater catamaran net, your own glass floor viewing panel, and 24/7 private butler services.",
    amenities: ["Ocean Hammock", "Glass Floor Panel", "Private Chef", "Wifi & Automation", "Sommelier Minibar", "Helipad Access", "Lagoon Access", "24/7 Butler"],
    gallery: [
      "/assets/R1.jpg",
      "/assets/R2.jpg",
      "/assets/R3.jpg",
      "/assets/R4.jpg",
      "/assets/R5.jpg",
      "/assets/R6.jpg",
      "/assets/R7.jpg",
      "/assets/R8.jpg",
      "/assets/R9.jpg",
      "/assets/R10.jpg",
      "/assets/R11.jpg",
      "/assets/R12.jpg",
      "/assets/resort_suite.jpg"
    ],
    panorama: "/assets/R1.jpg",
    reviews: [
      { author: "Lady Beatrice", rating: 5, comment: "An architectural marvel. Floating over the water feels like heaven." },
      { author: "Lord Sterling", rating: 5, comment: "Impeccable butler service. The glass floor sunset views are unforgettable." }
    ]
  },
  "infinity-villa": {
    title: "Infinity Villa",
    tagline: "Where the pool meets the sky",
    price: 2200,
    video: "/assets/DMR.mp4",
    description: "Perched high on the volcanic cliffs of Santorini. Features a multi-tiered 50-meter private infinity pool, a sunken fireplace terrace, outdoor lava-rock showers, and panoramic sunset caldera vistas.",
    amenities: ["50m Infinity Pool", "Sunken Fire Pit", "Caldera Sunset View", "Wifi", "Volcanic Spa Access", "Private Sommelier", "Outdoors Bath", "Yacht Charter"],
    gallery: [
      "/assets/R2.jpg",
      "/assets/R3.jpg",
      "/assets/R4.jpg",
      "/assets/R5.jpg",
      "/assets/R6.jpg",
      "/assets/R7.jpg",
      "/assets/R8.jpg",
      "/assets/R9.jpg",
      "/assets/R10.jpg",
      "/assets/R11.jpg",
      "/assets/R12.jpg",
      "/assets/R1.jpg",
      "/assets/resort_pool.jpg"
    ],
    panorama: "/assets/R2.jpg",
    reviews: [
      { author: "Elena Rostova", rating: 5, comment: "The infinity pool feels like you are swimming straight into the sky." },
      { author: "Xavier Dupont", rating: 5, comment: "Absolute luxury. Sunsets from the fire pit are otherworldly." }
    ]
  },
  "sky-beach-residence": {
    title: "Sky Beach Residence",
    tagline: "Panoramic penthouse luxury",
    price: 2500,
    video: "/assets/DMR.mp4",
    description: "Our crown jewel desert penthouse in Dubai. Built directly on private sand dunes, featuring a multi-tier glass rooftop pool, a state-of-the-art wellness spa, personal helipad, and private yacht harbor dock access.",
    amenities: ["Rooftop Glass Pool", "Private Helipad", "Dune Spa Suite", "Private Cinema", "Yacht Access", "Smart Room Controls", "Butler Desk", "Chef Crew"],
    gallery: [
      "/assets/R3.jpg",
      "/assets/R4.jpg",
      "/assets/R5.jpg",
      "/assets/R6.jpg",
      "/assets/R7.jpg",
      "/assets/R8.jpg",
      "/assets/R9.jpg",
      "/assets/R10.jpg",
      "/assets/R11.jpg",
      "/assets/R12.jpg",
      "/assets/R1.jpg",
      "/assets/R2.jpg",
      "/assets/resort_sanctuary.jpg"
    ],
    panorama: "/assets/R3.jpg",
    reviews: [
      { author: "Sheikh M. Al Maktoum", rating: 5, comment: "A masterpiece of modern beach architecture. Unmatched service." },
      { author: "Vittoria S.", rating: 5, comment: "Stunning roof pool overlooking the palm dunes." }
    ]
  },
  "moonlight-cottage": {
    title: "Moonlight Cottage",
    tagline: "Secluded twilight sanctuary",
    price: 1400,
    video: "/assets/DMR.mp4",
    description: "A private, romantic jungle-beach sanctuary in Ubud. Surrounded by lush emerald palm leaves, featuring a natural stone plunge pool, outdoor open-air bath, and direct, hidden walking trail to white sand shorelines.",
    amenities: ["Jungle Plunge Pool", "Lava-Rock Bath", "Private Beach Trail", "Tropical Garden", "Wifi", "Couple Massage", "Bespoke Dining", "Airport Heli-Pick"],
    gallery: [
      "/assets/R4.jpg",
      "/assets/R5.jpg",
      "/assets/R6.jpg",
      "/assets/R7.jpg",
      "/assets/R8.jpg",
      "/assets/R9.jpg",
      "/assets/R10.jpg",
      "/assets/R11.jpg",
      "/assets/R12.jpg",
      "/assets/R1.jpg",
      "/assets/R2.jpg",
      "/assets/R3.jpg",
      "/assets/resort_island.jpg"
    ],
    panorama: "/assets/R4.jpg",
    reviews: [
      { author: "Julian & Clara", rating: 5, comment: "Quiet, romantic, and beautifully isolated in the palms." },
      { author: "Dr. Amanda Rose", rating: 5, comment: "The outdoor bathtub under the stars was the highlight of our trip." }
    ]
  },
  "golden-palm-villa": {
    title: "Golden Palm Villa",
    tagline: "Exclusive tropical estate",
    price: 3000,
    video: "/assets/DMR.mp4",
    description: "Our largest multi-level estate villa on Palm Jumeirah. Includes five master suite bedrooms, private indoor home theater, fully equipped fitness center, personal chef team, and multi-tier decks facing the ocean.",
    amenities: ["Five Grand Suites", "Indoor Cinema", "Bespoke Chef Crew", "Fitness Center", "Private Sommelier", "Beachfront Deck", "Infinity Pool", "Butler Desk"],
    gallery: [
      "/assets/R5.jpg",
      "/assets/R6.jpg",
      "/assets/R7.jpg",
      "/assets/R8.jpg",
      "/assets/R9.jpg",
      "/assets/R10.jpg",
      "/assets/R11.jpg",
      "/assets/R12.jpg",
      "/assets/R1.jpg",
      "/assets/R2.jpg",
      "/assets/R3.jpg",
      "/assets/R4.jpg",
      "/assets/resort_suite.jpg"
    ],
    panorama: "/assets/R5.jpg",
    reviews: [
      { author: "Marcus Aurelius Group", rating: 5, comment: "Spacious luxury fit for royalty. Perfect service." },
      { author: "Samantha Croft", rating: 5, comment: "The chef team served a 7-course dinner that rivaled Michelin spots." }
    ]
  }
};

export default function VillaDetailPage({ params }) {
  const resolvedParams = use(params);
  const { id: villaId } = resolvedParams;
  const router = useRouter();

  const user = useSelector((state) => state.user);
  const villa = SIGNATURE_DETAILS[villaId] || SIGNATURE_DETAILS["royal-ocean-suite"];

  const [activeTab, setActiveTab] = useState("amenities");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [dayCount, setDayCount] = useState(1);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Panorama mouse shift coordinates
  const [panoOffset, setPanoOffset] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev + 1) % villa.gallery.length);
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) => (prev - 1 + villa.gallery.length) % villa.gallery.length);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, villa.gallery]);

  useEffect(() => {
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      const diffTime = end - start;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setDayCount(diffDays > 0 ? diffDays : 1);
    } else {
      setDayCount(1);
    }
  }, [startDate, endDate]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPanoOffset({ x, y });
  };

  const handleToggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  const addonPrice = selectedAddons.reduce((sum, id) => {
    const addon = LUXURY_ADDONS.find((a) => a.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  const finalTotal = (villa.price * dayCount) + addonPrice;

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!user) {
      router.push("/login");
      return;
    }

    if (!startDate || !endDate) {
      alert("Please select check-in and check-out dates.");
      return;
    }

    setBookingLoading(true);

    try {
      // 1. Fetch properties to find corresponding database listing ID for title
      const res = await fetch("/api/properties");
      if (!res.ok) throw new Error("Could not check listing database");
      
      const properties = await res.json();
      const dbListing = properties.find(
        (p) => p.title.toLowerCase() === villa.title.toLowerCase()
      );

      if (!dbListing) {
        alert("Resort database synchronizing, please try again in a second.");
        setBookingLoading(false);
        return;
      }

      const bookingForm = {
        customerId: user._id,
        listingId: dbListing._id,
        hostId: dbListing.creator._id || dbListing.creator,
        startDate: new Date(startDate).toDateString(),
        endDate: new Date(endDate).toDateString(),
        totalPrice: finalTotal,
      };

      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bookingForm),
      });

      if (response.ok) {
        setBookingSuccess(true);
        setTimeout(() => {
          router.push(`/${user._id}/trips`);
        }, 1500);
      } else {
        alert("Booking failed. Please try again.");
      }
    } catch (err) {
      console.error(err);
      alert("An error occurred during booking.");
    } finally {
      setBookingLoading(false);
    }
  };

  return (
    <div className="bg-obsidian-950 text-gray-200 min-h-screen relative selection:bg-gold-400 selection:text-obsidian-950">
      <Navbar />

      {/* Floating Back Button */}
      <button
        onClick={() => router.back()}
        className="fixed top-24 left-8 z-40 flex items-center gap-2 px-5 py-2.5 rounded-full border border-gold-400/20 text-gold-400 hover:border-gold-400 hover:scale-105 bg-obsidian-950/80 backdrop-blur-md shadow-lg transition-all duration-300 font-cinzel text-[10px] tracking-widest cursor-pointer"
      >
        &larr; BACK
      </button>

      {/* Fullscreen Cinematic Video Backdrop */}
      <div className="fixed inset-0 w-full h-full z-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute w-full h-full object-cover opacity-85 scale-105 pointer-events-none"
        >
          <source src={villa.video} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-obsidian-950/80" />
      </div>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-28 grid grid-cols-1 lg:grid-cols-12 gap-16">
        
        {/* Left Column: Story details & tabs */}
        <div className="lg:col-span-7 flex flex-col gap-10">
          <div>
            <span className="font-cinzel text-xs text-gold-400 tracking-[0.3em] font-semibold uppercase block mb-3">
              {villa.tagline}
            </span>
            <h1 className="font-serif text-4xl md:text-6xl font-medium tracking-tight text-white mb-6">
              {villa.title}
            </h1>
            <p className="text-gray-300 font-light text-sm md:text-base leading-relaxed tracking-wide">
              {villa.description}
            </p>
          </div>

          {/* Glassmorphic Interaction Tabs */}
          <div className="rounded-2xl glass-panel border border-gold-400/10 overflow-hidden shadow-2xl">
            <div className="flex border-b border-gold-400/10 bg-obsidian-950/40">
              {[
                { id: "amenities", label: "AMENITIES" },
                { id: "gallery", label: "GALLERY" },
                { id: "360", label: "360° VIEWER" },
                { id: "reviews", label: "REVIEWS" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-4 text-[10px] tracking-[0.25em] font-cinzel font-medium transition-all cursor-pointer ${
                    activeTab === tab.id
                      ? "bg-gold-400/10 text-gold-400 border-b border-gold-400"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="p-8 min-h-[300px]">
              <AnimatePresence mode="wait">
                {activeTab === "amenities" && (
                  <motion.div
                    key="amenities"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="grid grid-cols-2 md:grid-cols-3 gap-6"
                  >
                    {villa.amenities.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3 bg-obsidian-900/60 p-4 rounded-xl border border-gold-400/5 hover:border-gold-400/25 transition-all">
                        <FaCrown className="text-gold-400 text-sm" />
                        <span className="text-xs font-light text-gray-200">{item}</span>
                      </div>
                    ))}
                  </motion.div>
                )}

                {activeTab === "gallery" && (
                  <motion.div
                    key="gallery"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-4"
                  >
                    {villa.gallery.map((img, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, scale: 0.94, y: 15 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.05 * idx, ease: [0.16, 1, 0.3, 1] }}
                        whileHover={{ scale: 1.03 }}
                        onClick={() => setLightboxIndex(idx)}
                        className="rounded-xl overflow-hidden aspect-[4/3] border border-gold-400/15 group relative shadow-md cursor-zoom-in"
                      >
                        <motion.img
                          src={img}
                          alt="Resort View"
                          whileHover={{ scale: 1.08 }}
                          transition={{ duration: 0.6 }}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                          <span className="font-cinzel text-[9px] tracking-[0.2em] text-gold-400 bg-black/60 px-3 py-1.5 rounded-lg border border-gold-400/25 uppercase font-semibold">Zoom View</span>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                )}

                {activeTab === "360" && (
                  <motion.div
                    key="360"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col gap-4"
                  >
                    <span className="font-cinzel text-[9px] tracking-widest text-gold-400 uppercase">
                      Drag mouse over image to rotate perspective
                    </span>
                    <div
                      onMouseMove={handleMouseMove}
                      className="w-full aspect-[16/9] rounded-xl overflow-hidden border border-gold-400/20 relative cursor-move"
                      style={{
                        backgroundImage: `url(${villa.panorama})`,
                        backgroundPosition: `${panoOffset.x}% ${panoOffset.y}%`,
                        backgroundSize: "180%",
                        transition: "background-position 0.1s ease-out"
                      }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                    </div>
                  </motion.div>
                )}

                {activeTab === "reviews" && (
                  <motion.div
                    key="reviews"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col gap-6"
                  >
                    {villa.reviews.map((rev, idx) => (
                      <div key={idx} className="bg-obsidian-900/60 p-6 rounded-xl border border-gold-400/5 flex flex-col gap-3">
                        <div className="flex justify-between items-center">
                          <span className="font-cinzel text-xs text-white/80">{rev.author}</span>
                          <div className="flex gap-1">
                            {[...Array(rev.rating)].map((_, i) => (
                              <FaStar key={i} className="text-gold-400 text-[10px]" />
                            ))}
                          </div>
                        </div>
                        <p className="text-xs font-light text-gray-400 leading-relaxed italic">
                          "{rev.comment}"
                        </p>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Right Column: Dynamic booking platform widget */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl glass-panel border border-gold-400/20 p-8 shadow-2xl relative bg-obsidian-950/80 backdrop-blur-xl">
            <span className="font-cinzel text-[10px] tracking-[0.3em] text-gold-400 font-semibold block mb-2 uppercase">
              Bespoke Booking Portal
            </span>
            <div className="flex items-baseline gap-2 mb-8">
              <span className="font-cinzel text-3xl font-semibold text-white">${villa.price}</span>
              <span className="text-xs text-gray-400 font-light uppercase tracking-wider">/ night</span>
            </div>

            <form onSubmit={handleBooking} className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">Check-In</label>
                <div className="relative">
                  <input
                    type="date"
                    required
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full bg-obsidian-900 border border-gold-400/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-400/70 transition-all font-light"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">Check-Out</label>
                <div className="relative">
                  <input
                    type="date"
                    required
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full bg-obsidian-900 border border-gold-400/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-400/70 transition-all font-light"
                  />
                </div>
              </div>

              {/* E-commerce Curated Add-ons Selector */}
              <div className="pt-6 border-t border-gold-400/10 flex flex-col gap-4">
                <label className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">
                  Curated Experiences & Services
                </label>
                <div className="grid grid-cols-1 gap-3">
                  {LUXURY_ADDONS.map((addon) => {
                    const isSelected = selectedAddons.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => handleToggleAddon(addon.id)}
                        className={`flex items-center justify-between p-3.5 rounded-xl border text-left transition-all duration-300 group cursor-pointer ${
                          isSelected
                            ? "bg-gold-400/10 border-gold-400 shadow-[0_0_12px_rgba(212,175,55,0.15)]"
                            : "bg-obsidian-900 border-gold-400/10 hover:border-gold-400/30"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-lg">{addon.icon}</span>
                          <div>
                            <p className="text-xs font-medium text-white group-hover:text-gold-400 transition-colors">
                              {addon.name}
                            </p>
                            <p className="text-[9px] text-gray-500 uppercase tracking-wider mt-0.5">
                              Premium Service
                            </p>
                          </div>
                        </div>
                        <span className={`font-cinzel text-xs font-semibold ${
                          isSelected ? "text-gold-400" : "text-gray-400"
                        }`}>
                          +${addon.price}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Total calculations */}
              <div className="pt-6 border-t border-gold-400/10 flex flex-col gap-4">
                <div className="flex justify-between items-center text-xs text-gray-400">
                  <span>Suite Base Price ({dayCount} nights)</span>
                  <span>${villa.price * dayCount}</span>
                </div>
                {selectedAddons.length > 0 && (
                  <div className="flex justify-between items-center text-xs text-gray-400">
                    <span>Curated Experiences Add-ons</span>
                    <span className="text-gold-400/90">+${addonPrice}</span>
                  </div>
                )}
                <div className="flex justify-between items-center pt-4 border-t border-gold-400/10 text-white font-cinzel">
                  <span className="text-xs tracking-wider">ESTIMATED TOTAL</span>
                  <span className="text-lg text-gold-400 font-semibold text-luxury-glow">${finalTotal}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={bookingLoading || bookingSuccess}
                className="w-full gold-glow-button py-4 rounded-xl font-cinzel text-xs tracking-[0.25em] font-semibold text-center mt-4 transition-all duration-300 relative overflow-hidden flex items-center justify-center cursor-pointer"
                data-cursor="RESERVE"
              >
                {bookingLoading ? (
                  <span className="flex items-center gap-2">
                    RESERVING...
                  </span>
                ) : bookingSuccess ? (
                  <span className="text-green-400 uppercase">RESERVATIONS CONFIRMED</span>
                ) : (
                  "BOOK NOW"
                )}
              </button>
            </form>
          </div>
        </div>

      </main>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-6 cursor-zoom-out"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Header */}
            <div className="flex justify-between items-center w-full z-10" onClick={(e) => e.stopPropagation()}>
              <span className="font-cinzel text-xs text-gold-400 tracking-widest uppercase">
                {villa.title} &mdash; GALLERY {lightboxIndex + 1} / {villa.gallery.length}
              </span>
              <button
                className="text-white hover:text-gold-400 font-cinzel text-[10px] tracking-widest cursor-pointer border border-white/10 hover:border-gold-400/50 px-4 py-2 rounded-lg bg-black/40 backdrop-blur-md transition-all"
                onClick={() => setLightboxIndex(null)}
              >
                CLOSE [ESC]
              </button>
            </div>

            {/* Slider Center Image */}
            <div className="flex-1 flex items-center justify-center relative select-none">
              {/* Prev Button */}
              <button
                className="absolute left-4 p-4 rounded-full border border-white/10 text-white hover:text-gold-400 pointer-events-auto hover:bg-white/5 transition-all cursor-pointer z-10 font-cinzel text-xs tracking-wider"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((prev) => (prev - 1 + villa.gallery.length) % villa.gallery.length);
                }}
              >
                &larr; PREV
              </button>

              <motion.img
                key={lightboxIndex}
                src={villa.gallery[lightboxIndex]}
                alt="Fullscreen View"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="max-h-[75vh] max-w-[85vw] object-contain rounded-lg border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)]"
                onClick={(e) => e.stopPropagation()}
              />

              {/* Next Button */}
              <button
                className="absolute right-4 p-4 rounded-full border border-white/10 text-white hover:text-gold-400 pointer-events-auto hover:bg-white/5 transition-all cursor-pointer z-10 font-cinzel text-xs tracking-wider"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((prev) => (prev + 1) % villa.gallery.length);
                }}
              >
                NEXT &rarr;
              </button>
            </div>

            {/* Thumbnails Row */}
            <div className="flex justify-center gap-2 overflow-x-auto py-4 z-10 w-full" onClick={(e) => e.stopPropagation()}>
              {villa.gallery.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setLightboxIndex(idx)}
                  className={`w-14 h-10 rounded-md overflow-hidden border transition-all flex-shrink-0 cursor-pointer ${
                    lightboxIndex === idx ? "border-gold-400 scale-105" : "border-white/10 opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={img} className="w-full h-full object-cover" alt="thumbnail" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
