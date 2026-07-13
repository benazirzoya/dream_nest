"use client";

import React, { useState } from "react";
import { setLogin } from "@/redux/state";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaCrown, FaEnvelope, FaLock } from "react-icons/fa";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const loggedIn = await response.json();

      if (response.ok) {
        dispatch(
          setLogin({
            user: loggedIn.user,
            token: loggedIn.token,
          })
        );
        router.push("/");
      } else {
        setError(loggedIn.message || "Invalid credentials. Please try again.");
      }
    } catch (err) {
      console.error("Login failed", err);
      setError("An unexpected error occurred. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-obsidian-950 px-6 py-12 overflow-hidden">
      {/* Background Cinematic Visual */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-25 scale-105"
        style={{ backgroundImage: `url('/assets/login.jpg')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-tr from-obsidian-950 via-obsidian-950/80 to-transparent" />

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md glass-panel border border-gold-400/20 rounded-2xl p-8 md:p-10 shadow-[0_0_30px_rgba(212,175,55,0.15)]"
      >
        <div className="w-full h-32 rounded-xl overflow-hidden border border-gold-400/20 mb-6 shadow-[0_0_15px_rgba(212,175,55,0.08)] relative">
          <img src="/assets/resort_suite.jpg" className="w-full h-full object-cover opacity-80" alt="Login Banner" />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/80 via-transparent to-transparent" />
        </div>
        <div className="flex flex-col items-center mb-8">
          <h2 className="font-cinzel text-xl font-bold tracking-widest text-gold-400 text-luxury-glow mb-1">
            WELCOME BACK
          </h2>
          <p className="text-xs text-gray-400 font-light tracking-wide">
            ENTER THE GATEWAY TO THE SANCTUARY
          </p>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-6 p-3.5 rounded-lg border border-red-500/20 bg-red-500/5 text-red-400 text-xs font-light text-center"
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Email Input */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase tracking-widest text-gold-400/80 font-medium">
              Email Address
            </label>
            <div className="flex items-center bg-obsidian-950/95 border border-gold-400/20 focus-within:border-gold-400 rounded-lg px-3.5 py-3 transition-colors">
              <FaEnvelope className="text-gold-400/60 mr-3 text-sm" />
              <input
                type="email"
                placeholder="name@support.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-transparent text-gray-200 placeholder-gray-600 outline-none w-full text-sm font-light"
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="flex flex-col gap-1.5 text-left">
            <label className="text-[10px] uppercase tracking-widest text-gold-400/80 font-medium">
              Password
            </label>
            <div className="flex items-center bg-obsidian-950/95 border border-gold-400/20 focus-within:border-gold-400 rounded-lg px-3.5 py-3 transition-colors">
              <FaLock className="text-gold-400/60 mr-3 text-sm" />
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="bg-transparent text-gray-200 placeholder-gray-600 outline-none w-full text-sm font-light"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="gold-glow-button w-full py-3.5 rounded-lg text-xs font-cinzel font-semibold tracking-[0.25em] cursor-pointer mt-4"
          >
            {loading ? "AUTHENTICATING..." : "LOG IN"}
          </button>
        </form>

        <div className="text-center mt-8 border-t border-gold-400/10 pt-6">
          <p className="text-xs font-light text-gray-500">
            Don't have an account?{" "}
            <Link
              href="/register"
              className="text-gold-400 hover:text-gold-300 font-medium hover:underline transition-colors ml-1"
            >
              Sign Up Here
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
