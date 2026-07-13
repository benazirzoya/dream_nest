"use client";

import React, { useEffect, useState, use } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";
import { facilities } from "@/lib/data";
import { FaCrown, FaCalendarAlt, FaMapMarkerAlt, FaHome, FaUsers, FaBed, FaBath } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

export default function ListingDetailsPage({ params }) {
  // Await the dynamic parameters in Next.js App Router
  const resolvedParams = use(params);
  const { id: listingId } = resolvedParams;

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [listing, setListing] = useState(null);

  // Booking states
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [dayCount, setDayCount] = useState(1);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const user = useSelector((state) => state.user);
  const router = useRouter();

  const [lightboxIndex, setLightboxIndex] = useState(null);

  const allPhotos = [...(listing?.listingPhotoPaths || [])];
  const fallbackPhotos = [
    "assets/R1.jpg",
    "assets/R2.jpg",
    "assets/R3.jpg",
    "assets/R4.jpg",
    "assets/R5.jpg",
    "assets/R6.jpg",
    "assets/R7.jpg",
    "assets/R8.jpg",
    "assets/R9.jpg",
    "assets/R10.jpg",
    "assets/R11.jpg",
    "assets/R12.jpg",
    "assets/resort_suite.jpg",
    "assets/resort_pool.jpg",
    "assets/resort_sanctuary.jpg"
  ];
  if (allPhotos.length < 13) {
    let index = 0;
    while (allPhotos.length < 13) {
      allPhotos.push(fallbackPhotos[index % fallbackPhotos.length]);
      index++;
    }
  }

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev + 1) % allPhotos.length);
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) => (prev - 1 + allPhotos.length) % allPhotos.length);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, allPhotos]);

  const getListingDetails = async () => {
    try {
      const response = await fetch(`/api/properties/${listingId}`);
      if (!response.ok) {
        throw new Error("Failed to fetch listing details.");
      }
      const data = await response.json();
      setListing(data);
    } catch (err) {
      setError(err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getListingDetails();
  }, [listingId]);

  // Calculate day count when dates change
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
      const bookingForm = {
        customerId: user._id,
        listingId,
        hostId: listing?.creator?._id,
        startDate: new Date(startDate).toDateString(),
        endDate: new Date(endDate).toDateString(),
        totalPrice: listing.price * dayCount,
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

  if (loading) return <Loader />;
  if (error) {
    return (
      <div className="bg-obsidian-950 text-gray-200 min-h-screen flex items-center justify-center flex-col gap-4">
        <p className="text-red-400 font-light text-lg">Error: {error}</p>
        <button onClick={() => router.push("/")} className="gold-glow-button px-6 py-2.5 rounded-full text-xs">
          BACK TO HOME
        </button>
      </div>
    );
  }

  const formattedPhotoPath = (path) => {
    if (!path) return "/assets/addImage.png";
    const cleaned = path.replace("public/", "").replace("public\\", "").replace(/\\/g, "/").replace(/^\//, "");
    if (cleaned.startsWith("uploads/")) {
      return `http://localhost:3001/${cleaned}`;
    }
    return `/${cleaned}`;
  };

  const todayStr = new Date().toISOString().split("T")[0];

  return (
    <div className="bg-obsidian-950 text-gray-200 min-h-screen">
      <Navbar />

      {/* Floating Back Button */}
      <button
        onClick={() => router.back()}
        className="fixed top-24 left-8 z-40 flex items-center gap-2 px-5 py-2.5 rounded-full border border-gold-400/20 text-gold-400 hover:border-gold-400 hover:scale-105 bg-obsidian-950/80 backdrop-blur-md shadow-lg transition-all duration-300 font-cinzel text-[10px] tracking-widest cursor-pointer"
      >
        &larr; BACK
      </button>

      <main className="max-w-7xl mx-auto px-6 py-28">
        {/* Title and location */}
        <div className="mb-8">
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-3xl md:text-5xl font-medium tracking-tight text-white mb-3"
          >
            {listing?.title}
          </motion.h1>
          <div className="flex items-center gap-2 text-gold-400 text-xs tracking-wider">
            <FaMapMarkerAlt />
            <span>
              {listing?.streetAddress}, {listing?.city}, {listing?.province}, {listing?.country}
            </span>
          </div>
        </div>

        {/* Cinematic Magazine-Style Collage (Displays All 13 Images Directly on the Page) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 rounded-2xl overflow-hidden border border-gold-400/10 shadow-[0_0_30px_rgba(0,0,0,0.5)] p-4 bg-obsidian-950/60 backdrop-blur-md">
          {allPhotos.map((photo, index) => {
            // Determine sizing for magazine grid:
            // Items 0, 5, 10 span 2 columns and 2 rows for an editorial magazine look
            const isLarge = index === 0 || index === 5 || index === 10;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: Math.min(index * 0.05, 0.3), ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ scale: 1.015 }}
                className={`relative aspect-[4/3] overflow-hidden cursor-zoom-in group rounded-xl border border-gold-400/5 hover:border-gold-400/40 shadow-lg ${
                  isLarge ? "col-span-2 row-span-2 md:h-[450px]" : "h-full"
                }`}
                onClick={() => setLightboxIndex(index)}
              >
                <motion.img
                  src={formattedPhotoPath(photo)}
                  alt={`Listing view ${index + 1}`}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="font-cinzel text-[8px] tracking-[0.2em] text-gold-400 bg-black/60 px-3 py-1.5 rounded-lg border border-gold-400/25 uppercase font-semibold">
                    Zoom Image
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Split Content: Details & Booking */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Left Column: Details */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            {/* Property stats */}
            <div className="flex flex-wrap gap-6 text-sm text-gray-300 font-light border-b border-gold-400/10 pb-6">
              <div className="flex items-center gap-2">
                <FaHome className="text-gold-400" />
                <span>{listing?.type}</span>
              </div>
              <div className="flex items-center gap-2">
                <FaUsers className="text-gold-400" />
                <span>{listing?.guestCount} Guests</span>
              </div>
              <div className="flex items-center gap-2">
                <FaBed className="text-gold-400" />
                <span>{listing?.bedroomCount} Bedrooms</span>
              </div>
              <div className="flex items-center gap-2">
                <FaBath className="text-gold-400" />
                <span>{listing?.bathroomCount} Bathrooms</span>
              </div>
            </div>

            {/* Host Details */}
            <div className="flex items-center gap-4 bg-obsidian-900/40 p-4 border border-gold-400/15 rounded-xl self-start">
              <img
                src={
                  listing?.creator?.profileImagePath
                    ? `http://localhost:3001/${listing.creator.profileImagePath.replace("public/", "").replace("public\\", "").replace(/\\/g, "/").replace(/^\//, "")}`
                    : "/assets/addImage.png"
                }
                alt={`${listing?.creator?.firstName} ${listing?.creator?.lastName}`}
                className="w-12 h-12 rounded-full object-cover border border-gold-400/40"
              />
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest font-medium">Hosted By</p>
                <h3 className="font-cinzel text-sm text-gold-400 font-semibold tracking-wide">
                  {listing?.creator?.firstName} {listing?.creator?.lastName}
                </h3>
              </div>
            </div>

            {/* Description */}
            <div className="border-t border-gold-400/10 pt-6">
              <h3 className="font-cinzel text-gold-400 font-semibold tracking-wider mb-4">DESCRIPTION</h3>
              <p className="text-gray-400 font-light leading-relaxed text-sm md:text-base">
                {listing?.description}
              </p>
            </div>

            {/* Highlight */}
            {listing?.highlight && (
              <div className="border-t border-gold-400/10 pt-6">
                <h3 className="font-cinzel text-gold-400 font-semibold tracking-wider mb-2 uppercase">
                  {listing.highlight}
                </h3>
                <p className="text-gray-400 font-light text-sm">
                  {listing.highlightDesc}
                </p>
              </div>
            )}

            {/* Amenities Section */}
            <div className="border-t border-gold-400/10 pt-6">
              <h3 className="font-cinzel text-gold-400 font-semibold tracking-wider mb-6">WHAT THIS SANCTUARY OFFERS</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {listing?.amenities && listing.amenities.length > 0 ? (
                  listing.amenities[0].split(",").map((item, index) => {
                    const matchedFacility = facilities.find((f) => f.name.trim() === item.trim());
                    return (
                      <div
                        key={index}
                        className="flex items-center gap-3 p-3 rounded-xl bg-obsidian-900/30 border border-gold-400/5 hover:border-gold-400/20 hover:shadow-[0_0_10px_rgba(212,175,55,0.05)] transition-all"
                      >
                        <span className="text-gold-400 text-lg">
                          {matchedFacility?.icon || <FaCrown />}
                        </span>
                        <span className="text-sm font-light text-gray-300">{item}</span>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-gray-500 text-xs">Standard resort amenities included.</p>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Booking Widget */}
          <div className="sticky top-28">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-panel border border-gold-400/20 rounded-2xl p-6 md:p-8 shadow-[0_0_25px_rgba(212,175,55,0.12)]"
            >
              <div className="flex justify-between items-baseline mb-6 border-b border-gold-400/10 pb-4">
                <span className="text-xs text-gray-500 uppercase tracking-wider font-light">Rate</span>
                <p className="text-lg font-semibold text-gray-200">
                  <span className="text-gold-400 font-cinzel text-xl text-luxury-glow">${listing?.price}</span>
                  <span className="text-xs text-gray-500 font-light"> / night</span>
                </p>
              </div>

              {bookingSuccess ? (
                <div className="text-center py-8">
                  <div className="inline-block p-3 rounded-full bg-gold-400/15 border border-gold-400 text-gold-400 mb-4 animate-pulse">
                    <FaCrown className="text-2xl" />
                  </div>
                  <h3 className="font-cinzel text-gold-400 font-semibold tracking-wider text-sm mb-2">
                    BOOKING CONFIRMED
                  </h3>
                  <p className="text-xs text-gray-500 font-light">Preparing your luxury itinerary...</p>
                </div>
              ) : (
                <form onSubmit={handleBooking} className="flex flex-col gap-4">
                  <div className="flex items-center gap-2 mb-2 text-gold-400/80 text-xs font-semibold tracking-wider">
                    <FaCalendarAlt />
                    <span>SELECT YOUR DATES</span>
                  </div>

                  {/* Check In Date */}
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] uppercase tracking-widest text-gray-500 font-medium">Check-In</label>
                    <input
                      type="date"
                      min={todayStr}
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      required
                      className="bg-obsidian-950 border border-gold-400/20 focus:border-gold-400 rounded-lg p-2.5 text-xs text-gray-300 outline-none w-full cursor-pointer"
                    />
                  </div>

                  {/* Check Out Date */}
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] uppercase tracking-widest text-gray-500 font-medium">Check-Out</label>
                    <input
                      type="date"
                      min={startDate || todayStr}
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      required
                      className="bg-obsidian-950 border border-gold-400/20 focus:border-gold-400 rounded-lg p-2.5 text-xs text-gray-300 outline-none w-full cursor-pointer"
                    />
                  </div>

                  {/* Breakdown & Pricing */}
                  {startDate && endDate && (
                    <div className="bg-obsidian-950/80 border border-gold-400/10 rounded-lg p-4 mt-2 flex flex-col gap-2">
                      <div className="flex justify-between text-xs text-gray-400 font-light">
                        <span>Rate:</span>
                        <span>${listing?.price} x {dayCount} night{dayCount > 1 ? "s" : ""}</span>
                      </div>
                      <div className="border-t border-gold-400/10 pt-2 flex justify-between items-baseline">
                        <span className="text-xs text-gray-300 font-medium">Total:</span>
                        <span className="text-gold-400 font-cinzel font-semibold text-lg">${listing?.price * dayCount}</span>
                      </div>
                    </div>
                  )}

                  {/* Book Button */}
                  <button
                    type="submit"
                    disabled={bookingLoading}
                    className="gold-glow-button w-full py-3.5 rounded-lg text-xs font-cinzel font-semibold tracking-[0.2em] cursor-pointer mt-4"
                  >
                    {bookingLoading ? "SECURING RESERVATION..." : user ? "BOOK RESERVE" : "LOGIN TO BOOK"}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </main>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && allPhotos.length > 0 && (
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
                {listing?.title} &mdash; GALLERY {lightboxIndex + 1} / {allPhotos.length}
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
                  setLightboxIndex((prev) => (prev - 1 + allPhotos.length) % allPhotos.length);
                }}
              >
                &larr; PREV
              </button>

              <motion.img
                key={lightboxIndex}
                src={formattedPhotoPath(allPhotos[lightboxIndex])}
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
                  setLightboxIndex((prev) => (prev + 1) % allPhotos.length);
                }}
              >
                NEXT &rarr;
              </button>
            </div>

            {/* Thumbnails Row */}
            <div className="flex justify-center gap-2 overflow-x-auto py-4 z-10 w-full" onClick={(e) => e.stopPropagation()}>
              {allPhotos.map((photo, idx) => (
                <button
                  key={idx}
                  onClick={() => setLightboxIndex(idx)}
                  className={`w-14 h-10 rounded-md overflow-hidden border transition-all flex-shrink-0 cursor-pointer ${
                    lightboxIndex === idx ? "border-gold-400 scale-105" : "border-white/10 opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={formattedPhotoPath(photo)} className="w-full h-full object-cover" alt="thumbnail" />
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
