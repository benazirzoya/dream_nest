"use client";

import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setLogout } from "@/redux/state";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { FaSearch, FaUser, FaBars } from "react-icons/fa";

export default function Navbar() {
  const [dropdownMenu, setDropdownMenu] = useState(false);
  const [search, setSearch] = useState("");
  const [mounted, setMounted] = useState(false);

  const user = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Automatically close dropdown on page navigation
  useEffect(() => {
    setDropdownMenu(false);
  }, [pathname]);

  // Automatically close dropdown on scroll
  useEffect(() => {
    if (!dropdownMenu) return;
    const handleScroll = () => {
      setDropdownMenu(false);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [dropdownMenu]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim() !== "") {
      router.push(`/properties/search/${search}`);
    }
  };

  return (
    <div className="navbar">
      <Link href="/" className="logo-container">
        <span className="font-cinzel text-sm md:text-base tracking-[0.25em] font-semibold text-white hover:text-gold-400 transition-colors duration-500 text-luxury-glow">
          DREAM NEST
        </span>
        <span className="font-cinzel text-[7px] tracking-[0.35em] text-gold-400 font-semibold uppercase mt-0.5">
          Luxury Sanctuary
        </span>
      </Link>

      <form onSubmit={handleSearch} className="navbar_search">
        <input
          type="text"
          placeholder="Search ..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button 
          type="submit"
          disabled={search.trim() === ""}
          className="search-btn"
          style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center" }}
        >
          <FaSearch className="search-icon" style={{ color: "#d4af37", fontSize: "14px" }} />
        </button>
      </form>

      <div className="navbar_right">
        {mounted && user ? (
          <Link href="/create-listing" className="host">
            Become A Host
          </Link>
        ) : (
          <Link href="/login" className="host">
            Become A Host
          </Link>
        )}

        <button
          className="navbar_right_account"
          onClick={() => setDropdownMenu(!dropdownMenu)}
        >
          <FaBars className="menu-icon" style={{ color: "#d4af37", fontSize: "15px" }} />
          {!(mounted && user) || !user.profileImagePath ? (
            <FaUser className="user-icon" style={{ color: "#d4af37", fontSize: "14px" }} />
          ) : (
            <img
              src={`/${user.profileImagePath.replace("public", "").replace(/\\/g, "/").replace(/^\//, "")}`}
              alt="profile photo"
              style={{ objectFit: "cover", borderRadius: "50%", width: "22px", height: "22px" }}
            />
          )}
        </button>

        {dropdownMenu && !(mounted && user) && (
          <div 
            className="navbar_right_accountmenu"
            onClick={() => setDropdownMenu(false)}
          >
            <Link href="/">Home</Link>
            <Link href="/about">About Us</Link>
            <Link href="/contact">Contact Us</Link>
            <Link href="/testimonials">Guest Testimonials</Link>
            <Link href="/login">Login</Link>
            <Link href="/register">Sign Up</Link>
          </div>
        )}

        {dropdownMenu && mounted && user && (
          <div 
            className="navbar_right_accountmenu"
            onClick={() => setDropdownMenu(false)}
          >
            <Link href="/">Home</Link>
            <Link href="/about">About Us</Link>
            <Link href="/contact">Contact Us</Link>
            <Link href="/testimonials">Guest Testimonials</Link>
            <Link href={`/${user._id}/trips`}>Trip List</Link>
            <Link href={`/${user._id}/wishList`}>Wish List</Link>
            <Link href={`/${user._id}/properties`}>Property List</Link>
            <Link href={`/${user._id}/reservations`}>Reservation List</Link>
            <Link href="/create-listing">Become A Host</Link>
            <Link
              href="/login"
              onClick={() => {
                dispatch(setLogout());
              }}
            >
              Logout
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
