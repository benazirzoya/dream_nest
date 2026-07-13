"use client";

import React, { useEffect, useState, useRef } from "react";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ListingCard from "@/components/ListingCard";
import Loader from "@/components/Loader";
import { categories } from "@/lib/data";
import { useDispatch, useSelector } from "react-redux";
import { setListings } from "@/redux/state";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { FaChevronDown } from "react-icons/fa";

// Dynamically import Three.js Canvas to prevent SSR issues
const ResortIslandCanvas = dynamic(
  () => import("@/components/ResortIslandCanvas"),
  { ssr: false }
);

import VillasShowcase from "@/components/VillasShowcase";
import CinematicHeroSlider from "@/components/CinematicHeroSlider";
import CanvasErrorBoundary from "@/components/CanvasErrorBoundary";

// Narrative Chapters for cinematic scroll (using the custom 8k luxury resort images)
const CHAPTERS = [
  {
    title: "The Sanctuary",
    subtitle: "CHAPTER I",
    description: "An exclusive beachfront retreat where silence meets the horizon. Crafted for deep reflection and absolute peace.",
    image: "/assets/luxury_resort_sunset_hero.jpg"
  },
  {
    title: "Ocean's Breath",
    subtitle: "CHAPTER II",
    description: "Immerse yourself in nature's rhythm. Wake up to private lagoon vistas and infinity pools fading into the azure waters.",
    image: "/assets/luxury_resort_ocean_infinity.jpg"
  },
  {
    title: "Golden Hour",
    subtitle: "CHAPTER III",
    description: "Every twilight paints a masterpiece. Sip rare vintage wines on teak decks illuminated by amber light.",
    image: "/assets/luxury_resort_overwater_sanctuary.jpg"
  },
  {
    title: "Infinite Horizons",
    subtitle: "CHAPTER IV",
    description: "Luxury beyond imagination. Your bucket list suite awaits, engineered for comfort and memories that endure forever.",
    image: "/assets/luxury_resort_private_island.jpg"
  }
];

// Counting Stats Counter component
function Counter({ value }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    let observer;
    if (ref.current) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            let start = 0;
            const end = value;
            if (start === end) return;
            const duration = 2000;
            const stepTime = Math.max(Math.floor(duration / end), 25);
            
            const timer = setInterval(() => {
              start += 1;
              setCount(start);
              if (start >= end) clearInterval(timer);
            }, stepTime);
            
            observer.disconnect();
          }
        },
        { threshold: 0.1 }
      );
      observer.observe(ref.current);
    }
    return () => {
      if (observer) observer.disconnect();
    };
  }, [value]);

  return <span ref={ref}>{count}</span>;
}

export default function HomePage() {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const [introFinished, setIntroFinished] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const listings = useSelector((state) => state.listings) || [];
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const x = (clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      const y = (clientY - window.innerHeight / 2) / (window.innerHeight / 2);
      setMousePos({ x, y });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Scroll storytelling state
  const scrollContainerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: scrollContainerRef,
    offset: ["start start", "end end"]
  });

  const [activeChapter, setActiveChapter] = useState(0);
  const [scrollProgressVal, setScrollProgressVal] = useState(0);

  // Monitor scroll progress for Three.js camera controller
  useEffect(() => {
    return scrollYProgress.onChange((v) => {
      setScrollProgressVal(v);
      const idx = Math.min(
        Math.floor(v * CHAPTERS.length),
        CHAPTERS.length - 1
      );
      if (idx !== activeChapter && idx >= 0) {
        setActiveChapter(idx);
      }
    });
  }, [scrollYProgress, activeChapter]);


  const getFeedListings = async () => {
    try {
      const response = await fetch(
        selectedCategory !== "All"
          ? `/api/properties?category=${selectedCategory}`
          : "/api/properties"
      );
      if (response.ok) {
        const data = await response.json();
        dispatch(setListings({ listings: data }));
      }
      setLoading(false);
    } catch (err) {
      console.error("Fetch Listings Failed:", err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    getFeedListings();
  }, [selectedCategory]);

  // Transformed values based on scroll
  const videoOpacity = useTransform(scrollYProgress, [0, 0.25], [0.8, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.25], [1.05, 1.2]);
  const heroContentY = useTransform(scrollYProgress, [0, 0.25], [0, -100]);
  const heroContentOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const mistOpacity = useTransform(scrollYProgress, [0.06, 0.16, 0.26], [0, 0.98, 0]);
  const mistScale = useTransform(scrollYProgress, [0.06, 0.26], [0.95, 1.25]);

  return (
    <div className="bg-obsidian-950 text-gray-200 min-h-screen relative selection:bg-gold-400 selection:text-obsidian-950">
      
      {/* Cinematic Opener Loader */}
      <AnimatePresence>
        {!introFinished && (
          <Loader onComplete={() => setIntroFinished(true)} />
        )}
      </AnimatePresence>

      <Navbar />

      {/* Floating Right Side Chapter Navigator Indicator (Aesthetic gold timeline) */}
      <div className="fixed right-8 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col gap-6 items-center">
        {CHAPTERS.map((ch, idx) => (
          <button 
            key={idx}
            onClick={() => {
              const el = document.getElementById("explore");
              if (el) {
                // Scroll to the specific chapter block index
                const yOffset = window.innerHeight * idx;
                window.scrollTo({
                  top: el.offsetTop + yOffset,
                  behavior: "smooth"
                });
              }
            }}
            className="flex items-center gap-4 group/indicator cursor-pointer text-left focus:outline-none"
            data-cursor="GOTO"
          >
            <span className={`text-[8px] font-cinzel tracking-[0.25em] transition-all duration-500 font-semibold ${
              activeChapter === idx ? "text-gold-400 opacity-100 translate-x-0" : "text-white/30 opacity-0 group-hover/indicator:opacity-100 -translate-x-2"
            }`}>
              0{idx + 1}
            </span>
            <div className={`w-1.5 h-1.5 rounded-full border transition-all duration-300 ${
              activeChapter === idx ? "bg-gold-400 border-gold-400 scale-125 shadow-[0_0_8px_#d4af37]" : "bg-transparent border-white/30 group-hover/indicator:border-gold-400"
            }`} />
          </button>
        ))}
      </div>



      {/* 1. Cinematic Hero Section */}
      <header className="relative w-full h-screen overflow-hidden flex items-center justify-center z-10">
        {/* Background Video Wrapper (offset opposite of mouse for dynamic parallax depth) */}
        <motion.div
          style={{ 
            opacity: videoOpacity,
            x: -mousePos.x * 18,
            y: -mousePos.y * 12
          }}
          className="absolute inset-0 w-full h-full pointer-events-none z-0 scale-105"
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="/assets/hero.mp4" type="video/mp4" />
          </video>
        </motion.div>

        {/* Subtle Animated Film Grain & Ocean Haze Overlays */}
        <div className="film-grain" />
        <div className="ocean-haze" />

        {/* Cinematic Light Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10 z-0 pointer-events-none" />

        {/* Hero Content (follows mouse direction slightly for foreground parallax) */}
        <motion.div 
          style={{ 
            y: heroContentY, 
            opacity: heroContentOpacity,
            x: mousePos.x * 12,
            y: mousePos.y * 8
          }}
          className="relative z-10 text-center max-w-4xl px-6 flex flex-col items-center"
        >
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
            className="mb-6"
          >
            <span className="font-cinzel text-[9px] tracking-[0.45em] font-semibold text-gold-400 uppercase text-luxury-glow">
              THE LUXURY COLLECTION
            </span>
          </motion.div>

          <h1 className="font-cinzel text-4xl md:text-7xl font-light tracking-[0.45em] mb-6 leading-tight text-white text-luxury-glow drop-shadow-2xl uppercase flex flex-wrap justify-center overflow-hidden">
            {"DREAM NEST".split("").map((char, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0, y: 55, filter: "blur(12px)" }}
                animate={introFinished ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
                transition={{
                  duration: 1.5,
                  delay: 0.15 + idx * 0.08,
                  ease: [0.16, 1, 0.3, 1]
                }}
                className={char === " " ? "w-6" : "inline-block"}
              >
                {char}
              </motion.span>
            ))}
          </h1>

          <p className="text-gold-400 font-serif italic text-base md:text-2xl max-w-2xl mb-12 tracking-wide text-luxury-glow overflow-hidden flex flex-wrap justify-center">
            {"Where Every Sunrise Feels Like Home.".split(" ").map((word, wIdx) => (
              <span key={wIdx} className="inline-block mx-1.5 overflow-hidden">
                <motion.span
                  initial={{ opacity: 0, y: 25 }}
                  animate={introFinished ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 1.2,
                    delay: 1.1 + wIdx * 0.12,
                    ease: "easeOut"
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </p>

          <div className="flex gap-4 flex-wrap justify-center">
            <motion.a
              initial={{ opacity: 0, y: 20 }}
              animate={introFinished ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.0, delay: 1.8 }}
              href="#explore"
              className="gold-glow-button px-8 py-3.5 rounded-full font-cinzel text-xs tracking-[0.2em] font-medium"
              data-cursor="EXPLORE"
            >
              Explore Villas
            </motion.a>
            <motion.a
              initial={{ opacity: 0, y: 20 }}
              animate={introFinished ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.0, delay: 1.9 }}
              href="#listings"
              className="px-8 py-3.5 rounded-full border border-white/20 hover:border-gold-400/50 transition-all font-cinzel text-xs tracking-[0.2em] font-medium"
              data-cursor="RESERVE"
            >
              Reserve Your Escape
            </motion.a>
          </div>

          {/* Animated Scroll Down Indicator */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="absolute bottom-10 flex flex-col items-center gap-2 cursor-pointer"
            onClick={() => {
              const el = document.getElementById("explore");
              el?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <span className="font-cinzel text-[9px] tracking-[0.25em] text-gold-400/70">SCROLL</span>
            <FaChevronDown className="text-gold-400 text-xs" />
          </motion.div>
        </motion.div>
      </header>

      {/* 2. Interactive Scroll-Driven Storytelling Chapters */}
      <div ref={scrollContainerRef} id="explore" className="relative z-10 bg-transparent">
        {/* Sticky Background Image Frame */}
        <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center z-0">
          <AnimatePresence mode="wait">
            <motion.img
              key={activeChapter}
              src={CHAPTERS[activeChapter].image}
              alt={CHAPTERS[activeChapter].title}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1.0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>

          {/* Thin Gold Frame Box-Overlay for Awwwards Aesthetic */}
          <div className="absolute inset-8 border border-gold-400/10 rounded-2xl pointer-events-none z-20" />
        </div>

        {/* Narrative Scrolling Content Columns */}
        <div className="relative z-10 max-w-7xl mx-auto px-12">
          {CHAPTERS.map((ch, idx) => (
            <div
              key={idx}
              className="h-screen flex flex-col justify-center items-start max-w-xl md:max-w-2xl relative"
            >
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, margin: "-200px" }}
                transition={{ duration: 0.8 }}
                className="bg-obsidian-950/85 p-10 rounded-2xl border border-gold-400/20 shadow-[0_0_25px_rgba(212,175,55,0.15)] backdrop-blur-md"
              >
                <span className="font-cinzel text-xs text-gold-400 tracking-[0.3em] font-semibold block mb-2">
                  {ch.subtitle}
                </span>
                <h2 className="font-serif text-3xl md:text-5xl font-medium tracking-tight mb-6 text-white">
                  {ch.title}
                </h2>
                <p className="text-gray-200 font-light text-sm md:text-base leading-relaxed mb-8">
                  {ch.description}
                </p>
                <a
                  href="#listings"
                  className="inline-flex items-center gap-2 text-gold-400 text-xs tracking-[0.2em] font-cinzel font-semibold group"
                >
                  EXPLORE SUITES
                  <span className="group-hover:translate-x-1.5 transition-transform duration-300">
                    &rarr;
                  </span>
                </a>
              </motion.div>
            </div>
          ))}
        </div>
      </div>

      {/* 2.5 About Dream Nest - Immersive Split-Screen Story with Counting Stats */}
      <section className="relative z-20 bg-obsidian-950 border-y border-gold-400/10 py-28 shadow-2xl">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Luxury footage frame with subtle scale hover */}
          <div className="w-full aspect-[4/3] md:aspect-[16/10] rounded-2xl overflow-hidden border border-gold-400/25 shadow-[0_0_30px_rgba(212,175,55,0.1)] relative group/aboutimg">
            <img 
              src="/assets/resort_sanctuary.jpg" 
              className="w-full h-full object-cover scale-105 group-hover/aboutimg:scale-100 transition-transform duration-[2.5s] ease-out" 
              alt="Luxury Resort Story" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-transparent to-transparent" />
          </div>

          {/* Right: Elegant text description & counting stats */}
          <div className="flex flex-col gap-8">
            <div>
              <span className="font-cinzel text-xs text-gold-400 tracking-[0.3em] font-semibold uppercase block mb-3">
                THE RESORT LEGEND
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-medium tracking-tight text-white mb-6 leading-tight">
                Where Every Sunrise <br />
                <span className="text-gold-400 font-cinzel text-luxury-glow italic">Feels Like Home</span>
              </h2>
              <p className="text-gray-300 font-light text-sm md:text-base leading-relaxed tracking-wide">
                Born out of a vision to craft the world's most exclusive ocean escape, Dream Nest is an architectural sanctuary suspended between water and sky. Here, bespoke butler concierge services and floating suites converge to redefine luxury.
              </p>
            </div>

            {/* Grid of Counting Stats */}
            <div className="grid grid-cols-2 gap-8 pt-6 border-t border-gold-400/15">
              {[
                { val: 20, suffix: "+", label: "Private Villas" },
                { val: 150, suffix: "+", label: "Luxury Suites" },
                { val: 24, suffix: "/7", label: "Concierge Care" },
                { val: 5, suffix: "★", label: "World-Class Service" }
              ].map((stat, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="font-cinzel text-3xl md:text-4xl font-semibold text-gold-400 text-luxury-glow flex items-baseline">
                    <Counter value={stat.val} />
                    <span>{stat.suffix}</span>
                  </span>
                  <span className="text-[9px] uppercase tracking-widest text-gray-500 font-bold mt-1.5">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2.7 Cinematic 3D Villa Showcase */}
      <VillasShowcase />

      {/* 3. Explore & Listings Section */}
      <section id="listings" className="relative z-20 max-w-7xl mx-auto px-6 py-28">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2 mb-3"
          >
            <span className="font-cinzel text-[10px] tracking-[0.35em] text-gold-400 font-semibold uppercase">
              RESORT DESTINATIONS
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-3xl md:text-5xl font-medium tracking-tight mb-4 text-white"
          >
            Discover Luxury Suites
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gray-400 font-light text-sm md:text-base leading-relaxed"
          >
            Select from custom beachfront escapes, remote private islands, or mountaintop châteaux. Fully integrated booking engines.
          </motion.p>
        </div>

        {/* Categories Horizontal Scroll */}
        <div className="border border-gold-400/10 rounded-2xl p-4 bg-obsidian-950/40 backdrop-blur-md mb-12 shadow-[0_0_15px_rgba(0,0,0,0.5)]">
          <div className="flex gap-4 overflow-x-auto py-2 no-scrollbar scroll-smooth">
            {categories?.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedCategory(cat.label)}
                className={`flex items-center gap-3 px-5 py-2.5 rounded-full border text-xs tracking-wider transition-all duration-300 font-medium whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat.label
                    ? "bg-gold-400 text-obsidian-950 border-gold-400 shadow-[0_0_12px_rgba(212,175,55,0.4)]"
                    : "bg-obsidian-900 border-gold-400/10 text-gray-400 hover:text-gold-400 hover:border-gold-400/40"
                }`}
              >
                <span className="text-sm">{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Listings Display Grid */}
        {loading ? (
          <div className="h-96 flex items-center justify-center">
            <Loader />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {listings.length > 0 ? (
              listings.map((lst) => (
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
              ))
            ) : (
              <div className="col-span-full border border-gold-400/20 rounded-2xl p-16 text-center bg-obsidian-950/50">
                <p className="text-gray-400 font-light text-base mb-4">No luxury suites found in this category.</p>
                <button
                  onClick={() => setSelectedCategory("All")}
                  className="gold-glow-button px-6 py-2.5 rounded-full text-xs tracking-wider font-cinzel font-medium"
                >
                  VIEW ALL SUITES
                </button>
              </div>
            )}
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}
