"use client";

import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { FaArrowRight, FaChevronLeft, FaChevronRight } from "react-icons/fa";

const FEATURED_VILLAS = [
  {
    id: "royal-ocean-suite",
    title: "Royal Ocean Suite",
    tagline: "Unparalleled ocean-front majesty",
    price: "$1,800",
    image: "/assets/R1.jpg",
    description: "Suspended directly over the lagoon, featuring sliding glass doors, private overwater hammock, and a personal chef."
  },
  {
    id: "infinity-villa",
    title: "Infinity Villa",
    tagline: "Where the pool meets the sky",
    price: "$2,200",
    image: "/assets/R2.jpg",
    description: "Perched high on the cliffside with a private 50m heated infinity pool and panoramic sunset views."
  },
  {
    id: "sky-beach-residence",
    title: "Sky Beach Residence",
    tagline: "Panoramic penthouse luxury",
    price: "$2,500",
    image: "/assets/R3.jpg",
    description: "Architectural masterpiece on private dunes, boasting a glass rooftop terrace, private spa, and private yacht dock."
  },
  {
    id: "moonlight-cottage",
    title: "Moonlight Cottage",
    tagline: "Secluded twilight sanctuary",
    price: "$1,400",
    image: "/assets/R4.jpg",
    description: "A romantic hideaway nestled in tropical gardens, with a private pool, outdoor lava-rock shower, and direct beach access."
  },
  {
    id: "golden-palm-villa",
    title: "Golden Palm Villa",
    tagline: "Exclusive tropical estate",
    price: "$3,000",
    image: "/assets/R5.jpg",
    description: "Our largest estate featuring five grand suites, private home theater, multi-tier decks, and dedicated butler team."
  }
];

export default function VillasShowcase() {
  const router = useRouter();
  const scrollRef = useRef(null);

  const isHovered = useRef(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if (isHovered.current) return;
      if (scrollRef.current) {
        const container = scrollRef.current;
        const maxScrollLeft = container.scrollWidth - container.clientWidth;
        
        if (container.scrollLeft >= maxScrollLeft - 20) {
          container.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          container.scrollBy({ left: 460, behavior: "smooth" });
        }
      }
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -460, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 460, behavior: "smooth" });
    }
  };

  return (
    <section className="relative z-20 bg-obsidian-950/80 py-28 border-b border-gold-400/10 overflow-hidden">
      {/* Dynamic ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-400/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="font-cinzel text-xs text-gold-400 tracking-[0.3em] font-semibold uppercase block mb-3">
            THE SIGNATURE COLLECTION
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-medium tracking-tight text-white leading-tight">
            Luxury Villa Showcase
          </h2>
        </div>

        {/* Custom Navigation Controls */}
        <div className="flex gap-4">
          <button
            onClick={scrollLeft}
            className="p-4 rounded-full border border-gold-400/20 text-gold-400 hover:border-gold-400 hover:bg-gold-400/10 transition-all duration-300"
            data-cursor="PREV"
          >
            <FaChevronLeft className="text-sm" />
          </button>
          <button
            onClick={scrollRight}
            className="p-4 rounded-full border border-gold-400/20 text-gold-400 hover:border-gold-400 hover:bg-gold-400/10 transition-all duration-300"
            data-cursor="NEXT"
          >
            <FaChevronRight className="text-sm" />
          </button>
        </div>
      </div>

      {/* 3D Horizontal Scroll Container */}
      <div 
        ref={scrollRef}
        onMouseEnter={() => { isHovered.current = true; }}
        onMouseLeave={() => { isHovered.current = false; }}
        className="flex gap-10 overflow-x-auto py-12 px-6 md:px-12 no-scrollbar snap-x snap-mandatory scroll-smooth mask-image-horizontal"
      >
        {FEATURED_VILLAS.map((villa, idx) => (
          <motion.div
            key={villa.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: idx * 0.15 }}
            onClick={() => router.push(`/villas/${villa.id}`)}
            className="flex-shrink-0 w-[350px] md:w-[420px] snap-center cursor-pointer group/villa relative"
            data-cursor="EXPLORE"
          >
            {/* The Main floating card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                repeat: Infinity,
                duration: 4 + idx,
                ease: "easeInOut"
              }}
              whileHover={{ 
                scale: 1.03,
                rotateY: 6,
                rotateX: 3,
                y: -15
              }}
              className="relative rounded-2xl overflow-hidden glass-panel border border-gold-400/10 group-hover/villa:border-gold-400/60 shadow-[0_15px_35px_rgba(0,0,0,0.5)] transition-all duration-500 bg-obsidian-950/60 backdrop-blur-xl p-5"
            >
              {/* Photo Frame */}
              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden mb-6">
                <img
                  src={villa.image}
                  alt={villa.title}
                  className="w-full h-full object-cover group-hover/villa:scale-105 transition-transform duration-[2s]"
                />
                <div className="absolute top-4 right-4 bg-obsidian-950/85 px-4 py-1.5 rounded-full border border-gold-400/20">
                  <span className="font-cinzel text-xs text-gold-400 font-semibold">{villa.price} / NT</span>
                </div>
              </div>

              {/* Editorial copy */}
              <span className="font-cinzel text-[9px] tracking-[0.25em] text-gold-400/80 font-bold uppercase block mb-1">
                {villa.tagline}
              </span>
              <h3 className="font-serif text-2xl text-white mb-3 group-hover/villa:text-gold-400 transition-colors">
                {villa.title}
              </h3>
              <p className="text-gray-400 font-light text-xs leading-relaxed mb-6">
                {villa.description}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-gold-400/10">
                <span className="font-cinzel text-[10px] tracking-widest text-white/70">IMMERSIVE 3D ROOM</span>
                <span className="text-gold-400 flex items-center gap-1 text-xs font-semibold group-hover/villa:translate-x-2 transition-transform duration-300">
                  EXPLORE <FaArrowRight className="text-[10px]" />
                </span>
              </div>
            </motion.div>

            {/* Ocean Water Reflection beneath the card */}
            <div className="relative w-full h-16 opacity-15 pointer-events-none mt-4 overflow-hidden scale-y-[-1] blur-[3px]">
              <img
                src={villa.image}
                alt=""
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-obsidian-950" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
