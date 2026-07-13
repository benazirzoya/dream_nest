"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaCrown, FaUser, FaEnvelope, FaLock, FaImage } from "react-icons/fa";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    profileImage: null,
  });

  const [profilePreview, setProfilePreview] = useState(null);
  const [passwordMatch, setPasswordMatch] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "profileImage" && files && files[0]) {
      setFormData({
        ...formData,
        profileImage: files[0],
      });
      setProfilePreview(URL.createObjectURL(files[0]));
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  useEffect(() => {
    setPasswordMatch(
      formData.password === formData.confirmPassword || formData.confirmPassword === ""
    );
  }, [formData.password, formData.confirmPassword]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!passwordMatch) {
      setError("Passwords do not match!");
      return;
    }

    if (!formData.profileImage) {
      setError("Please upload a profile photo.");
      return;
    }

    setLoading(true);

    try {
      const register_form = new FormData();
      for (const key in formData) {
        register_form.append(key, formData[key]);
      }

      const response = await fetch("/api/auth/register", {
        method: "POST",
        body: register_form,
      });

      const result = await response.json();

      if (response.ok) {
        router.push("/login");
      } else {
        setError(result.message || "Registration failed. Please check details.");
      }
    } catch (err) {
      console.error("Registration failed", err);
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-obsidian-950 px-6 py-16 overflow-hidden">
      {/* Background Cinematic Visual */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20 scale-105"
        style={{ backgroundImage: `url('/assets/register.jpg')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-tr from-obsidian-950 via-obsidian-950/80 to-transparent" />

      {/* Register Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-lg glass-panel border border-gold-400/20 rounded-2xl p-8 md:p-10 shadow-[0_0_30px_rgba(212,175,55,0.15)]"
      >
        <div className="w-full h-32 rounded-xl overflow-hidden border border-gold-400/20 mb-6 shadow-[0_0_15px_rgba(212,175,55,0.08)] relative">
          <img src="/assets/resort_sanctuary.jpg" className="w-full h-full object-cover opacity-80" alt="Register Banner" />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/80 via-transparent to-transparent" />
        </div>
        <div className="flex flex-col items-center mb-8">
          <h2 className="font-cinzel text-xl font-bold tracking-widest text-gold-400 text-luxury-glow mb-1 text-center">
            CREATE ACCOUNT
          </h2>
          <p className="text-xs text-gray-400 font-light tracking-wide text-center">
            JOIN THE INNER CIRCLE OF THE BEACHFRONT RESORT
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
          {/* Name Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase tracking-widest text-gold-400/80 font-medium">
                First Name
              </label>
              <div className="flex items-center bg-obsidian-950/95 border border-gold-400/20 focus-within:border-gold-400 rounded-lg px-3.5 py-3 transition-colors">
                <FaUser className="text-gold-400/60 mr-3 text-xs" />
                <input
                  type="text"
                  name="firstName"
                  placeholder="John"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  className="bg-transparent text-gray-200 placeholder-gray-600 outline-none w-full text-sm font-light"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase tracking-widest text-gold-400/80 font-medium">
                Last Name
              </label>
              <div className="flex items-center bg-obsidian-950/95 border border-gold-400/20 focus-within:border-gold-400 rounded-lg px-3.5 py-3 transition-colors">
                <FaUser className="text-gold-400/60 mr-3 text-xs" />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Smith"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  className="bg-transparent text-gray-200 placeholder-gray-600 outline-none w-full text-sm font-light"
                />
              </div>
            </div>
          </div>

          {/* Email Input */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase tracking-widest text-gold-400/80 font-medium">
              Email Address
            </label>
            <div className="flex items-center bg-obsidian-950/95 border border-gold-400/20 focus-within:border-gold-400 rounded-lg px-3.5 py-3 transition-colors">
              <FaEnvelope className="text-gold-400/60 mr-3 text-xs" />
              <input
                type="email"
                name="email"
                placeholder="johnsmith@example.com"
                value={formData.email}
                onChange={handleChange}
                required
                className="bg-transparent text-gray-200 placeholder-gray-600 outline-none w-full text-sm font-light"
              />
            </div>
          </div>

          {/* Password Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase tracking-widest text-gold-400/80 font-medium">
                Password
              </label>
              <div className="flex items-center bg-obsidian-950/95 border border-gold-400/20 focus-within:border-gold-400 rounded-lg px-3.5 py-3 transition-colors">
                <FaLock className="text-gold-400/60 mr-3 text-xs" />
                <input
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="bg-transparent text-gray-200 placeholder-gray-600 outline-none w-full text-sm font-light"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase tracking-widest text-gold-400/80 font-medium">
                Confirm Password
              </label>
              <div className="flex items-center bg-obsidian-950/95 border border-gold-400/20 focus-within:border-gold-400 rounded-lg px-3.5 py-3 transition-colors">
                <FaLock className="text-gold-400/60 mr-3 text-xs" />
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  className="bg-transparent text-gray-200 placeholder-gray-600 outline-none w-full text-sm font-light"
                />
              </div>
            </div>
          </div>

          {/* Profile Photo Upload */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase tracking-widest text-gold-400/80 font-medium">
              Profile Photo
            </label>
            <div className="flex flex-col sm:flex-row items-center gap-4 bg-obsidian-950/95 border border-gold-400/20 rounded-lg p-4">
              <input
                id="image-upload"
                type="file"
                name="profileImage"
                accept="image/*"
                onChange={handleChange}
                required
                className="hidden"
              />
              <label
                htmlFor="image-upload"
                className="flex items-center gap-2 px-4 py-2 border border-gold-400/40 text-gold-400 hover:bg-gold-400/10 rounded-lg cursor-pointer text-xs font-semibold tracking-wider transition-all"
              >
                <FaImage /> SELECT PHOTO
              </label>
              
              {profilePreview ? (
                <img
                  src={profilePreview}
                  alt="Preview"
                  className="w-12 h-12 rounded-full object-cover border border-gold-400/50"
                />
              ) : (
                <span className="text-[11px] text-gray-600 font-light">No photo selected</span>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="gold-glow-button w-full py-3.5 rounded-lg text-xs font-cinzel font-semibold tracking-[0.25em] cursor-pointer mt-4"
          >
            {loading ? "CREATING ACCOUNT..." : "REGISTER"}
          </button>
        </form>

        <div className="text-center mt-8 border-t border-gold-400/10 pt-6">
          <p className="text-xs font-light text-gray-500">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-gold-400 hover:text-gold-300 font-medium hover:underline transition-colors ml-1"
            >
              Log In Here
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
