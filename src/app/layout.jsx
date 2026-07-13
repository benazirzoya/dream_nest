import React from "react";
import Providers from "@/components/Providers";
import LenisProvider from "@/components/LenisProvider";
import CustomCursor from "@/components/CustomCursor";
import "./globals.css";
import "@/styles/Navbar.scss";
import "@/styles/Footer.scss";

export const metadata = {
  title: "Dream Nest | Luxury Suite Beach Resort",
  description: "Experience luxury beyond imagination. Book premium suites, beachfront villas, and exclusive retreats.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Providers>
          <LenisProvider>
            <CustomCursor />
            {children}
          </LenisProvider>
        </Providers>
      </body>
    </html>
  );
}
