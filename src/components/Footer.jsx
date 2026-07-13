"use client";

import React from "react";
import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <div className="footer-wrapper" style={{ borderTop: "1px solid rgba(212, 175, 55, 0.08)", background: "#020203" }}>
      <div className="footer">
        <div className="footer_left">
          <a href="/" className="logo-container" style={{ textDecoration: "none", display: "flex", flexDirection: "column" }}>
            <span className="font-cinzel text-base tracking-[0.25em] font-semibold text-white hover:text-gold-400 transition-colors duration-500 text-luxury-glow">
              DREAM NEST
            </span>
            <span className="font-cinzel text-[7px] tracking-[0.35em] text-gold-400 font-semibold uppercase mt-0.5">
              Luxury Sanctuary
            </span>
          </a>
        </div>

        <div className="footer_center">
          <h3>Useful Links</h3>
          <ul>
            <li><a href="/about">About Us</a></li>
            <li><a href="/contact">Contact Us</a></li>
            <li><a href="/testimonials">Guest Testimonials</a></li>
            <li>Terms and Conditions</li>
          </ul>
        </div>

        <div className="footer_right">
          <h3>Contact</h3>
          <div className="footer_right_info">
            <FaPhoneAlt className="footer-icon" style={{ color: "#d4af37", marginRight: "10px" }} />
            <p>+1 234 567 890</p>
          </div>
          <div className="footer_right_info">
            <FaEnvelope className="footer-icon" style={{ color: "#d4af37", marginRight: "10px" }} />
            <p>dreamnest@support.com</p>
          </div>
          <img src="/assets/payment.png" alt="payment" />
        </div>
      </div>
      <div className="footer_bottom" style={{ textAlign: "center", padding: "20px 0", borderTop: "1px solid rgba(212, 175, 55, 0.05)" }}>
        <p style={{ fontSize: "10px", color: "rgba(255, 255, 255, 0.4)", fontFamily: "'Cinzel', serif", letterSpacing: "0.15em" }}>
          © 2026 DREAM NEST. ALL RIGHTS RESERVED. DESIGNED & DEVELOPED BY <span style={{ color: "#d4af37" }}>BENAZIR ZOYA</span>
        </p>
      </div>
    </div>
  );
}
