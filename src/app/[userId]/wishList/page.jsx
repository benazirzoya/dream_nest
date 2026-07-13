"use client";

import React, { use } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ListingCard from "@/components/ListingCard";
import { useSelector } from "react-redux";
import "@/styles/List.scss";

export default function WishListPage({ params }) {
  const resolvedParams = use(params);
  const { userId } = resolvedParams;
  const wishList = useSelector((state) => state.user?.wishList) || [];

  return (
    <div className="bg-obsidian-950 text-gray-200 min-h-screen">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 py-28">
        <h1 className="font-serif text-3xl md:text-5xl font-medium tracking-tight text-white mb-12">Your Wish List</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {wishList.length > 0 ? (
            wishList.map((lst) => {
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
              Your wish list is currently empty.
            </p>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
