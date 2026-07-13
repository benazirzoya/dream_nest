"use client";

import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setWishList } from "@/redux/state";
import { FaHeart, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function ListingCard({
  listingId,
  creator,
  listingPhotoPaths,
  city,
  province,
  country,
  category,
  type,
  price,
  startDate,
  endDate,
  totalPrice,
  booking,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const router = useRouter();
  const dispatch = useDispatch();

  const user = useSelector((state) => state.user);
  const token = useSelector((state) => state.token);
  const wishList = user?.wishList || [];

  const isLiked = wishList?.some(
    (item) => item?._id === listingId || item === listingId
  );

  const totalPhotos = listingPhotoPaths?.length || 0;

  const goToPrevSlide = (e) => {
    e.stopPropagation();
    if (totalPhotos === 0) return;
    setCurrentIndex((prevIndex) => (prevIndex - 1 + totalPhotos) % totalPhotos);
  };

  const goToNextSlide = (e) => {
    e.stopPropagation();
    if (totalPhotos === 0) return;
    setCurrentIndex((prevIndex) => (prevIndex + 1) % totalPhotos);
  };

  useEffect(() => {
    setCurrentIndex(0);
  }, [listingPhotoPaths]);

  const patchWishList = async (e) => {
    e.stopPropagation();
    if (!user) return;
    
    // Do not allow liking own listing
    if (user._id === creator?._id) return;

    try {
      const response = await fetch(`/api/users/${user._id}/${listingId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.ok) {
        const data = await response.json();
        dispatch(setWishList(data.wishList));
      }
    } catch (err) {
      console.error("Error updating wishlist:", err);
    }
  };

  const formattedPhotoPath = (path) => {
    if (!path) return "/assets/addImage.png";
    const cleaned = path.replace("public/", "").replace("public\\", "").replace(/\\/g, "/").replace(/^\//, "");
    if (cleaned.startsWith("uploads/")) {
      return `http://localhost:3001/${cleaned}`;
    }
    return `/${cleaned}`;
  };

  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    const rX = -(mouseY / height) * 12;
    const rY = (mouseX / width) * 12;
    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      onClick={() => router.push(`/properties/${listingId}`)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transition: "transform 0.15s ease-out, border-color 0.3s, box-shadow 0.3s",
      }}
      className="group relative cursor-pointer rounded-2xl overflow-hidden glass-panel border border-gold-400/10 hover:border-gold-400/80 hover:shadow-[0_0_25px_rgba(212,175,55,0.25)] flex flex-col h-full bg-obsidian-950/40"
      data-cursor="VIEW"
    >
      {/* Slider Container */}
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-obsidian-900">
        <div
          className="flex h-full transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {listingPhotoPaths && listingPhotoPaths.length > 0 ? (
            listingPhotoPaths.map((photo, index) => (
              <div key={index} className="w-full h-full flex-shrink-0 relative">
                <img
                  src={formattedPhotoPath(photo)}
                  alt={`Listing view ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
            ))
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-500">
              No Photos
            </div>
          )}
        </div>

        {/* Slide Controls (Hidden by default, reveal on card hover) */}
        {totalPhotos > 1 && (
          <div className="absolute inset-0 flex items-center justify-between p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <button
              onClick={goToPrevSlide}
              className="p-2 rounded-full glass-panel border border-gold-400/20 text-gold-400 hover:text-white pointer-events-auto hover:bg-gold-400/20 transition-all"
            >
              <FaChevronLeft className="text-xs" />
            </button>
            <button
              onClick={goToNextSlide}
              className="p-2 rounded-full glass-panel border border-gold-400/20 text-gold-400 hover:text-white pointer-events-auto hover:bg-gold-400/20 transition-all"
            >
              <FaChevronRight className="text-xs" />
            </button>
          </div>
        )}

        {/* Dots indicators */}
        {totalPhotos > 1 && (
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 pointer-events-none">
            {listingPhotoPaths.map((_, index) => (
              <span
                key={index}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-gold-400 w-3"
                    : "bg-white/40"
                }`}
              />
            ))}
          </div>
        )}

        {/* Wishlist Button */}
        {user && user._id !== creator?._id && (
          <button
            onClick={patchWishList}
            className="absolute top-3 right-3 z-10 p-2.5 rounded-full bg-obsidian-950/60 backdrop-blur-md border border-gold-400/10 hover:border-gold-400/60 hover:scale-115 transition-all duration-300"
          >
            <FaHeart
              className={`text-sm transition-colors duration-300 ${
                isLiked ? "text-red-500 text-luxury-glow" : "text-white/70"
              }`}
            />
          </button>
        )}
      </div>

      {/* Content Details */}
      <div className="p-5 flex flex-col flex-grow justify-between">
        <div>
          <div className="flex justify-between items-start gap-2 mb-1">
            <h3 className="font-cinzel font-semibold text-gray-200 group-hover:text-gold-400 transition-colors truncate text-sm tracking-wider uppercase">
              {city}, {province}
            </h3>
            <span className="text-[10px] uppercase tracking-widest text-gold-400 border border-gold-400/30 px-2 py-0.5 rounded-md bg-gold-400/5">
              {category}
            </span>
          </div>
          <p className="text-xs text-gray-500 font-light mb-3">{country}</p>
        </div>

        <div className="border-t border-gold-400/10 pt-4 mt-auto">
          {!booking ? (
            <div className="flex justify-between items-baseline">
              <span className="text-xs text-gray-400 font-light">{type}</span>
              <p className="text-sm font-medium text-gray-200">
                <span className="text-gold-400 font-semibold">${price}</span>{" "}
                <span className="text-xs text-gray-500 font-light">/ night</span>
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-xs text-gray-500 font-light">
                <span>Stay:</span>
                <span>{startDate} - {endDate}</span>
              </div>
              <div className="flex justify-between items-baseline border-t border-gold-400/5 pt-1.5">
                <span className="text-xs text-gray-400">Total Price:</span>
                <p className="text-sm font-semibold text-gold-400">${totalPrice}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
