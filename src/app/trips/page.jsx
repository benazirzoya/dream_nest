"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useSelector } from "react-redux";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ListingCard from "@/components/ListingCard";
import Loader from "@/components/Loader";
import { motion } from "framer-motion";
import { FaCrown, FaSuitcase, FaHeart, FaHome, FaFileInvoiceDollar } from "react-icons/fa";

function DashboardContent() {
  const user = useSelector((state) => state.user);
  const token = useSelector((state) => state.token);
  const router = useRouter();
  const searchParams = useSearchParams();

  // Selected tab state
  const queryTab = searchParams.get("tab") || "trips";
  const [activeTab, setActiveTab] = useState(queryTab);

  // Data lists
  const [trips, setTrips] = useState([]);
  const [properties, setProperties] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  // Wishlist is read directly from Redux state
  const wishList = user?.wishList || [];

  useEffect(() => {
    if (!user) {
      router.push("/login");
    }
  }, [user]);

  const fetchDashboardData = async () => {
    if (!user) return;
    setLoading(true);
    try {
      // Fetch Trips
      const tripsRes = await fetch(`/api/users/${user._id}/trips`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (tripsRes.ok) {
        const tripsData = await tripsRes.json();
        setTrips(tripsData);
      }

      // Fetch Properties
      const propsRes = await fetch(`/api/users/${user._id}/properties`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (propsRes.ok) {
        const propsData = await propsRes.json();
        setProperties(propsData);
      }

      // Fetch Reservations
      const resRes = await fetch(`/api/users/${user._id}/reservations`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (resRes.ok) {
        const resData = await resRes.json();
        setReservations(resData);
      }
    } catch (err) {
      console.error("Failed to fetch dashboard data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [user]);

  useEffect(() => {
    setActiveTab(queryTab);
  }, [queryTab]);

  if (!user) return <Loader />;

  const tabs = [
    { id: "trips", label: "My Trips", icon: <FaSuitcase /> },
    { id: "wishlist", label: "Wish List", icon: <FaHeart /> },
    { id: "properties", label: "My Properties", icon: <FaHome /> },
    { id: "reservations", label: "Reservations", icon: <FaFileInvoiceDollar /> },
  ];

  return (
    <div className="bg-obsidian-950 text-gray-200 min-h-screen">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-28">
        <div className="w-full h-48 md:h-64 rounded-2xl overflow-hidden border border-gold-400/20 mb-8 shadow-[0_0_20px_rgba(212,175,55,0.1)] relative">
          <img src="/assets/resort_sanctuary.jpg" className="w-full h-full object-cover opacity-80" alt="Portal Sanctuary" />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/80 via-transparent to-transparent" />
        </div>
        <div className="flex flex-col items-center text-center mb-12">
          <h1 className="font-serif text-3xl md:text-5xl font-medium tracking-tight text-white mb-2">
            Your Sanctuary Portal
          </h1>
          <p className="text-xs text-gray-500 tracking-wider">
            MANAGE YOUR EXPERIENCES, WISHLISTS, AND LISTINGS
          </p>
        </div>

        {/* Custom Tab Switcher Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-2 rounded-2xl bg-obsidian-950/40 border border-gold-400/10 mb-12 shadow-[0_0_15px_rgba(0,0,0,0.5)]">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                // Update URL parameter without reloading
                router.replace(`/trips?tab=${tab.id}`, { scroll: false });
              }}
              className={`flex items-center justify-center gap-3 py-3.5 px-4 rounded-xl text-xs tracking-wider transition-all duration-300 font-semibold cursor-pointer ${
                activeTab === tab.id
                  ? "bg-gold-400 text-obsidian-950 border border-gold-400 shadow-[0_0_10px_rgba(212,175,55,0.3)]"
                  : "bg-obsidian-900/60 border border-gold-400/5 text-gray-400 hover:text-gold-400 hover:border-gold-400/25"
              }`}
            >
              <span className="text-sm">{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content Display */}
        {loading ? (
          <div className="h-64 flex items-center justify-center">
            <Loader />
          </div>
        ) : (
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* TRIPS TAB */}
            {activeTab === "trips" && (
              <div>
                <div className="w-full h-36 md:h-44 rounded-xl overflow-hidden border border-gold-400/20 mb-6 shadow-[0_0_15px_rgba(212,175,55,0.08)] relative">
                  <img src="/assets/resort_island.jpg" className="w-full h-full object-cover opacity-85" alt="Trips Tab Banner" />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/85 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-6">
                    <span className="font-cinzel text-xs text-gold-400 tracking-[0.25em] font-semibold">CHAPTER I</span>
                    <h2 className="font-serif text-lg text-white mt-1">Your Travel Sanctuary Logs</h2>
                  </div>
                </div>
                {trips.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {trips.map((trip) => (
                      <ListingCard
                        key={trip._id}
                        listingId={trip.listingId?._id}
                        creator={trip.listingId?.creator}
                        listingPhotoPaths={trip.listingId?.listingPhotoPaths || []}
                        city={trip.listingId?.city}
                        province={trip.listingId?.province}
                        country={trip.listingId?.country}
                        category={trip.listingId?.category}
                        type={trip.listingId?.type}
                        price={trip.listingId?.price}
                        startDate={trip.startDate}
                        endDate={trip.endDate}
                        totalPrice={trip.totalPrice}
                        booking={true}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="border border-gold-400/10 rounded-2xl p-16 text-center bg-obsidian-950/50">
                    <p className="text-gray-400 font-light text-base mb-4">No trips booked yet.</p>
                    <button
                      onClick={() => router.push("/")}
                      className="gold-glow-button px-6 py-2.5 rounded-full text-xs font-cinzel font-medium"
                    >
                      EXPLORE RESORTS
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* WISHLIST TAB */}
            {activeTab === "wishlist" && (
              <div>
                <div className="w-full h-36 md:h-44 rounded-xl overflow-hidden border border-gold-400/20 mb-6 shadow-[0_0_15px_rgba(212,175,55,0.08)] relative">
                  <img src="/assets/resort_suite.jpg" className="w-full h-full object-cover opacity-85" alt="Wishlist Tab Banner" />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/85 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-6">
                    <span className="font-cinzel text-xs text-gold-400 tracking-[0.25em] font-semibold">CHAPTER II</span>
                    <h2 className="font-serif text-lg text-white mt-1">Your Curated Collection</h2>
                  </div>
                </div>
                {wishList.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {wishList.map((lst) => (
                      <ListingCard
                        key={lst._id}
                        listingId={lst._id}
                        creator={lst.creator}
                        listingPhotoPaths={lst.listingPhotoPaths || []}
                        city={lst.city}
                        province={lst.province}
                        country={lst.country}
                        category={lst.category}
                        type={lst.type}
                        price={lst.price}
                        booking={false}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="border border-gold-400/10 rounded-2xl p-16 text-center bg-obsidian-950/50">
                    <p className="text-gray-400 font-light text-base mb-4">Your wish list is currently empty.</p>
                    <button
                      onClick={() => router.push("/")}
                      className="gold-glow-button px-6 py-2.5 rounded-full text-xs font-cinzel font-medium"
                    >
                      EXPLORE RESORTS
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* PROPERTIES TAB */}
            {activeTab === "properties" && (
              <div>
                <div className="w-full h-36 md:h-44 rounded-xl overflow-hidden border border-gold-400/20 mb-6 shadow-[0_0_15px_rgba(212,175,55,0.08)] relative">
                  <img src="/assets/resort_sanctuary.jpg" className="w-full h-full object-cover opacity-85" alt="Properties Tab Banner" />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/85 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-6">
                    <span className="font-cinzel text-xs text-gold-400 tracking-[0.25em] font-semibold">CHAPTER III</span>
                    <h2 className="font-serif text-lg text-white mt-1">Your Hosted Sanctuaries</h2>
                  </div>
                </div>
                {properties.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {properties.map((lst) => (
                      <ListingCard
                        key={lst._id}
                        listingId={lst._id}
                        creator={lst.creator}
                        listingPhotoPaths={lst.listingPhotoPaths || []}
                        city={lst.city}
                        province={lst.province}
                        country={lst.country}
                        category={lst.category}
                        type={lst.type}
                        price={lst.price}
                        booking={false}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="border border-gold-400/10 rounded-2xl p-16 text-center bg-obsidian-950/50">
                    <p className="text-gray-400 font-light text-base mb-4">You have not published any properties.</p>
                    <button
                      onClick={() => router.push("/create-listing")}
                      className="gold-glow-button px-6 py-2.5 rounded-full text-xs font-cinzel font-medium"
                    >
                      PUBLISH A PLACE
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* RESERVATIONS TAB */}
            {activeTab === "reservations" && (
              <div>
                <div className="w-full h-36 md:h-44 rounded-xl overflow-hidden border border-gold-400/20 mb-6 shadow-[0_0_15px_rgba(212,175,55,0.08)] relative">
                  <img src="/assets/resort_pool.jpg" className="w-full h-full object-cover opacity-85" alt="Reservations Tab Banner" />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/85 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-6">
                    <span className="font-cinzel text-xs text-gold-400 tracking-[0.25em] font-semibold">CHAPTER IV</span>
                    <h2 className="font-serif text-lg text-white mt-1">Your Guest Bookings</h2>
                  </div>
                </div>
                {reservations.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {reservations.map((res) => (
                      <ListingCard
                        key={res._id}
                        listingId={res.listingId?._id}
                        creator={res.listingId?.creator}
                        listingPhotoPaths={res.listingId?.listingPhotoPaths || []}
                        city={res.listingId?.city}
                        province={res.listingId?.province}
                        country={res.listingId?.country}
                        category={res.listingId?.category}
                        type={res.listingId?.type}
                        price={res.listingId?.price}
                        startDate={res.startDate}
                        endDate={res.endDate}
                        totalPrice={res.totalPrice}
                        booking={true}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="border border-gold-400/10 rounded-2xl p-16 text-center bg-obsidian-950/50">
                    <p className="text-gray-400 font-light text-base mb-4">No reservations booked on your properties yet.</p>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default function TripsPage() {
  return (
    <Suspense fallback={<Loader />}>
      <DashboardContent />
    </Suspense>
  );
}
