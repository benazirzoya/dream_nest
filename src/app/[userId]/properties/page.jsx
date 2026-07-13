"use client";

import React, { useEffect, useState, use } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";
import ListingCard from "@/components/ListingCard";
import { useDispatch, useSelector } from "react-redux";
import { setPropertyList } from "@/redux/state";
import "@/styles/List.scss";

export default function PropertyListPage({ params }) {
  const resolvedParams = use(params);
  const { userId } = resolvedParams;
  const [loading, setLoading] = useState(true);

  const propertyList = useSelector((state) => state.user?.propertyList) || [];
  const dispatch = useDispatch();

  const getPropertyList = async () => {
    try {
      const response = await fetch(`/api/users/${userId}/properties`, {
        method: "GET",
      });
      if (response.ok) {
        const data = await response.json();
        dispatch(setPropertyList(data));
      }
      setLoading(false);
    } catch (err) {
      console.error("Fetch all properties failed", err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) {
      getPropertyList();
    }
  }, [userId]);

  return (
    <div className="bg-obsidian-950 text-gray-200 min-h-screen">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 py-28">
        <h1 className="font-serif text-3xl md:text-5xl font-medium tracking-tight text-white mb-12">Your Property List</h1>
        {loading ? (
          <div className="h-96 flex items-center justify-center">
            <Loader />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {propertyList.length > 0 ? (
              propertyList.map((lst) => {
                if (!lst) return null;
                return (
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
                );
              })
            ) : (
              <p className="text-gray-400 font-light text-base col-span-full border border-gold-400/10 rounded-2xl p-16 text-center bg-obsidian-900/20">
                You have not listed any properties yet.
              </p>
            )}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
