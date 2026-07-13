"use client";

import React, { useEffect, useState, use } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";
import ListingCard from "@/components/ListingCard";
import { useDispatch, useSelector } from "react-redux";
import { setTripList } from "@/redux/state";
import "@/styles/List.scss";

export default function TripListPage({ params }) {
  const resolvedParams = use(params);
  const { userId } = resolvedParams;
  const [loading, setLoading] = useState(true);
  
  const tripList = useSelector((state) => state.user?.tripList) || [];
  const dispatch = useDispatch();

  const getTripList = async () => {
    try {
      const response = await fetch(`/api/users/${userId}/trips`, {
        method: "GET",
      });
      if (response.ok) {
        const data = await response.json();
        dispatch(setTripList(data));
      }
      setLoading(false);
    } catch (err) {
      console.error("Fetch Trip List failed!", err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) {
      getTripList();
    }
  }, [userId]);

  return (
    <div className="bg-obsidian-950 text-gray-200 min-h-screen">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 py-28">
        <h1 className="font-serif text-3xl md:text-5xl font-medium tracking-tight text-white mb-12">Your Trip List</h1>
        {loading ? (
          <div className="h-96 flex items-center justify-center">
            <Loader />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {tripList.length > 0 ? (
              tripList.map(({ listingId, hostId, startDate, endDate, totalPrice, booking = true }) => {
                if (!listingId) return null;
                return (
                  <ListingCard
                    key={listingId._id}
                    listingId={listingId._id}
                    creator={hostId._id || hostId}
                    listingPhotoPaths={listingId.listingPhotoPaths || []}
                    city={listingId.city}
                    province={listingId.province}
                    country={listingId.country}
                    category={listingId.category}
                    startDate={startDate}
                    endDate={endDate}
                    totalPrice={totalPrice}
                    booking={booking}
                  />
                );
              })
            ) : (
              <p className="text-gray-400 font-light text-base col-span-full border border-gold-400/10 rounded-2xl p-16 text-center bg-obsidian-900/20">
                You have not booked any trips yet.
              </p>
            )}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
