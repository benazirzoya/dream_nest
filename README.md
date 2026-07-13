# 🏰 DREAM NEST — Luxury Sanctuary

> An award-winning, immersive digital experience designed for the world’s most discerning travelers. Discover architectural masterpieces, private lagoons, and bespoke hospitality.

Live Production URL: [dreamnest-lyart.vercel.app](https://dreamnest-lyart.vercel.app)

---

## 📸 Immersive Sanctuary Preview

<p align="center">
  <img src="public/assets/luxury_resort_sunset_hero.jpg" alt="Dream Nest Sunset Hero" width="100%" />
</p>

### 🌅 Signature Collections
<p align="center">
  <img src="public/assets/luxury_resort_private_island.jpg" width="49%" alt="Private Island Sanctuary" />
  <img src="public/assets/luxury_resort_overwater_sanctuary.jpg" width="49%" alt="Overwater Sanctuary" />
</p>

---

## ✨ Features & Design Highlights

*   **Awwwards-Style Villas Autoplay**: An automatic, looping showcase slider displaying premium villas. Pauses instantly when a user hovers to inspect details, and resumes automatically upon mouse exit.
*   **13-Image Magazine Grid Collage**: Fully visible, asymmetric mosaic grid layouts showcasing all 13 high-resolution listing views directly on details pages. Integrates a custom lightbox modal with prev/next navigation controls.
*   **Parallax Atmospheric Backgrounds**: Ambient, low-opacity fixed background images applied to the *About Us* and *Contact Us* sections to create a deep, glassmorphic layout.
*   **Smooth Cinematic Scroll**: Embedded with **Lenis Smooth Scroll** for ultra-responsive page transitions.
*   **Unified Next.js API Architecture**: Blends a Next.js App Router front-end with serverless API endpoints connected securely to MongoDB Atlas.

---

## 🛠 Tech Stack

*   **Framework**: Next.js 16.2 (App Router & Turbopack)
*   **Styling**: Vanilla CSS, SASS (SCSS Modules) & TailwindCSS
*   **Animations**: Framer Motion & GSAP
*   **Database**: MongoDB Atlas via Mongoose ODM
*   **Deployment**: Vercel Serverless

---

## 🚀 Quick Start

### 1. Configure Environment Variables
Create a `.env` file in the root directory:
```env
MONGO_URL=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_signing_token
```

### 2. Local Setup
```bash
# Install dependencies
npm install

# Run the unified development server
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view your local sanctuary.

---

<p align="center" style="font-family: serif; letter-spacing: 0.15em; font-size: 11px;">
  © 2026 DREAM NEST. ALL RIGHTS RESERVED. DESIGNED & DEVELOPED BY BENAZIR ZOYA
</p>
