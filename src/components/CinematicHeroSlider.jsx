"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SLIDES = [
  "/assets/luxury_resort_sunset_hero.jpg",
  "/assets/luxury_resort_ocean_infinity.jpg",
  "/assets/luxury_resort_overwater_sanctuary.jpg",
  "/assets/luxury_resort_private_island.jpg"
];

export default function CinematicHeroSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 6500); // Cycle every 6.5s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full z-0 overflow-hidden bg-obsidian-950">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.01 }}
          animate={{ opacity: 0.82, scale: 1.07 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2.5, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full"
        >
          <img
            src={SLIDES[index]}
            alt="Cinematic Beach Resort"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </AnimatePresence>
      
      {/* Cinematic dark shading cover */}
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-transparent to-obsidian-950/60 z-10 pointer-events-none" />
    </div>
  );
}
