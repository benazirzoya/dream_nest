"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [hovered, setHovered] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 40, stiffness: 350, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Add custom-cursor-active class to body when mounted
    document.body.classList.add("custom-cursor-active");

    const moveMouse = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    const handleMouseEnter = () => {
      setVisible(true);
    };

    window.addEventListener("mousemove", moveMouse);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    // Watch for custom hover attributes
    const addHoverListeners = () => {
      const hoverElements = document.querySelectorAll(
        "a, button, [role='button'], input, select, textarea, .hover-spotlight"
      );
      
      hoverElements.forEach((el) => {
        el.addEventListener("mouseenter", () => {
          setHovered(true);
          const text = el.getAttribute("data-cursor") || "";
          setCursorText(text);
        });
        el.addEventListener("mouseleave", () => {
          setHovered(false);
          setCursorText("");
        });
      });
    };

    addHoverListeners();

    // Create mutation observer to bind dynamically added elements
    const observer = new MutationObserver(addHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", moveMouse);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      observer.disconnect();
    };
  }, [mouseX, mouseY, visible]);

  if (!visible) return null;

  return (
    <>
      {/* Dynamic Gold Spotlight Glow behind the cursor to illuminate content elements */}
      <motion.div
        className="fixed top-0 left-0 w-[220px] h-[220px] rounded-full pointer-events-none z-[9990] bg-[radial-gradient(circle,rgba(212,175,55,0.08)_0%,transparent_70%)] blur-[15px]"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />

      {/* Outer Spring Ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-gold-400 pointer-events-none z-[9999] mix-blend-screen"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: hovered ? 1.8 : 1,
          backgroundColor: hovered ? "rgba(212, 175, 55, 0.1)" : "rgba(212, 175, 55, 0)",
          borderColor: hovered ? "rgba(212, 175, 55, 0.8)" : "rgba(212, 175, 55, 0.4)",
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0.2 }}
      >
        {cursorText && (
          <span className="absolute inset-0 flex items-center justify-center text-[7px] font-cinzel font-semibold tracking-widest text-gold-400 uppercase select-none">
            {cursorText}
          </span>
        )}
      </motion.div>

      {/* Inner Dot */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-gold-400 rounded-full pointer-events-none z-[10000]"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: hovered ? 0.5 : 1,
        }}
      />
    </>
  );
}
