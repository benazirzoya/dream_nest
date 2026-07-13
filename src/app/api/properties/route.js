import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import Listing from "@/lib/models/Listing";
import fs from "fs";
import path from "path";

import User from "@/lib/models/User";

async function seedFeaturedVillas() {
  try {
    const count = await Listing.countDocuments();
    if (count > 0) {
      return; // Already seeded, skip to prevent ID rotation!
    }

    // Create placeholder host if none exists
    let host = await User.findOne();
    if (!host) {
      host = new User({
        firstName: "Dream Nest",
        lastName: "Host",
        email: "host@dreamnest.com",
        password: "$2a$10$placeholderhashedpwdstring",
        profileImagePath: "uploads/default.png"
      });
      await host.save();
    }

    const defaultVillas = [
      {
        title: "Royal Ocean Suite",
        category: "Beachfront",
        type: "An entire place",
        streetAddress: "1 Sanctuary Pier",
        aptSuite: "Suite 1",
        city: "Bora Bora",
        province: "Leeward Islands",
        country: "French Polynesia",
        guestCount: 4,
        bedroomCount: 2,
        bedCount: 2,
        bathroomCount: 2,
        amenities: ["Wireless Internet", "Air Conditioning", "Pool", "Kitchen", "Gym"],
        listingPhotoPaths: [
          "assets/R1.jpg",
          "assets/R2.jpg",
          "assets/R3.jpg",
          "assets/R4.jpg",
          "assets/R5.jpg",
          "assets/R6.jpg",
          "assets/R7.jpg",
          "assets/R8.jpg",
          "assets/R9.jpg",
          "assets/R10.jpg",
          "assets/R11.jpg",
          "assets/R12.jpg",
          "assets/resort_suite.jpg"
        ],
        description: "Suspended directly over the lagoon, featuring sliding glass doors, private overwater hammock, and a personal chef.",
        highlight: "Overwater Luxury",
        highlightDesc: "Direct lagoon access with glass floor portal views.",
        price: 1800,
        creator: host._id
      },
      {
        title: "Infinity Villa",
        category: "Amazing Pools",
        type: "An entire place",
        streetAddress: "8 Cliffside Rd",
        aptSuite: "Villa Infinity",
        city: "Santorini",
        province: "Cyclades",
        country: "Greece",
        guestCount: 6,
        bedroomCount: 3,
        bedCount: 3,
        bathroomCount: 3,
        amenities: ["Wireless Internet", "Air Conditioning", "Pool", "Hot Tub"],
        listingPhotoPaths: [
          "assets/R2.jpg",
          "assets/R3.jpg",
          "assets/R4.jpg",
          "assets/R5.jpg",
          "assets/R6.jpg",
          "assets/R7.jpg",
          "assets/R8.jpg",
          "assets/R9.jpg",
          "assets/R10.jpg",
          "assets/R11.jpg",
          "assets/R12.jpg",
          "assets/R1.jpg",
          "assets/resort_pool.jpg"
        ],
        description: "Perched high on the cliffside with a private 50m heated infinity pool and panoramic sunset views.",
        highlight: "Infinity Horizon",
        highlightDesc: "Heated private 50-meter infinity pool overlooking the caldera.",
        price: 2200,
        creator: host._id
      },
      {
        title: "Sky Beach Residence",
        category: "Luxury",
        type: "An entire place",
        streetAddress: "100 Golden Dunes",
        aptSuite: "Penthouse 1",
        city: "Dubai",
        province: "Dubai",
        country: "United Arab Emirates",
        guestCount: 8,
        bedroomCount: 4,
        bedCount: 4,
        bathroomCount: 5,
        amenities: ["Wireless Internet", "Air Conditioning", "Pool", "Kitchen", "Elevator"],
        listingPhotoPaths: [
          "assets/R3.jpg",
          "assets/R4.jpg",
          "assets/R5.jpg",
          "assets/R6.jpg",
          "assets/R7.jpg",
          "assets/R8.jpg",
          "assets/R9.jpg",
          "assets/R10.jpg",
          "assets/R11.jpg",
          "assets/R12.jpg",
          "assets/R1.jpg",
          "assets/R2.jpg",
          "assets/resort_sanctuary.jpg"
        ],
        description: "Architectural masterpiece on private dunes, boasting a glass rooftop terrace, private spa, and private yacht dock.",
        highlight: "Skyline Sanctum",
        highlightDesc: "Rooftop deck with private yacht landing pads.",
        price: 2500,
        creator: host._id
      },
      {
        title: "Moonlight Cottage",
        category: "Countryside",
        type: "An entire place",
        streetAddress: "50 Jungle Trail",
        aptSuite: "Cottage 4",
        city: "Bali",
        province: "Ubud",
        country: "Indonesia",
        guestCount: 2,
        bedroomCount: 1,
        bedCount: 1,
        bathroomCount: 1,
        amenities: ["Wireless Internet", "Air Conditioning", "Pool", "Hot Tub"],
        listingPhotoPaths: [
          "assets/R4.jpg",
          "assets/R5.jpg",
          "assets/R6.jpg",
          "assets/R7.jpg",
          "assets/R8.jpg",
          "assets/R9.jpg",
          "assets/R10.jpg",
          "assets/R11.jpg",
          "assets/R12.jpg",
          "assets/R1.jpg",
          "assets/R2.jpg",
          "assets/R3.jpg",
          "assets/resort_island.jpg"
        ],
        description: "A romantic hideaway nestled in tropical gardens, with a private pool, outdoor lava-rock shower, and direct beach access.",
        highlight: "Romantic Seclusion",
        highlightDesc: "Private plunge pool surrounded by tropical vegetation.",
        price: 1400,
        creator: host._id
      },
      {
        title: "Golden Palm Villa",
        category: "Luxury",
        type: "An entire place",
        streetAddress: "77 Palm Jumeirah",
        aptSuite: "Estate 7",
        city: "Dubai",
        province: "Dubai",
        country: "United Arab Emirates",
        guestCount: 10,
        bedroomCount: 5,
        bedCount: 6,
        bathroomCount: 6,
        amenities: ["Wireless Internet", "Air Conditioning", "Pool", "Kitchen", "Gym"],
        listingPhotoPaths: [
          "assets/R5.jpg",
          "assets/R6.jpg",
          "assets/R7.jpg",
          "assets/R8.jpg",
          "assets/R9.jpg",
          "assets/R10.jpg",
          "assets/R11.jpg",
          "assets/R12.jpg",
          "assets/R1.jpg",
          "assets/R2.jpg",
          "assets/R3.jpg",
          "assets/R4.jpg",
          "assets/resort_suite.jpg"
        ],
        description: "Our largest estate featuring five grand suites, private home theater, multi-tier decks, and dedicated butler team.",
        highlight: "Imperial Estate",
        highlightDesc: "Multi-level infinity pools and complete butler staff.",
        price: 3000,
        creator: host._id
      }
    ];

    await Listing.insertMany(defaultVillas);
    console.log("Successfully seeded 5 signature featured villas in MongoDB!");
  } catch (err) {
    console.error("Error seeding villas:", err.message);
  }
}

// GET listings (all or filtered by category)
export async function GET(req) {
  try {
    await connectToDatabase();
    await seedFeaturedVillas(); // Run database automatic seed check
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");

    let listings;
    if (category && category !== "All") {
      listings = await Listing.find({ category }).populate("creator");
    } else {
      listings = await Listing.find().populate("creator");
    }

    return NextResponse.json(listings, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: "Failed to fetch listings", error: err.message }, { status: 404 });
  }
}

// POST create listing
export async function POST(req) {
  try {
    await connectToDatabase();
    const formData = await req.formData();

    const creator = formData.get("creator");
    const category = formData.get("category");
    const type = formData.get("type");
    const streetAddress = formData.get("streetAddress");
    const aptSuite = formData.get("aptSuite");
    const city = formData.get("city");
    const province = formData.get("province");
    const country = formData.get("country");
    const guestCount = Number(formData.get("guestCount"));
    const bedroomCount = Number(formData.get("bedroomCount"));
    const bedCount = Number(formData.get("bedCount"));
    const bathroomCount = Number(formData.get("bathroomCount"));
    const amenities = formData.get("amenities") ? formData.get("amenities").split(",") : [];
    const title = formData.get("title");
    const description = formData.get("description");
    const highlight = formData.get("highlight");
    const highlightDesc = formData.get("highlightDesc");
    const price = Number(formData.get("price"));

    const files = formData.getAll("listingPhotos");
    if (!files || files.length === 0) {
      return NextResponse.json({ message: "No photos uploaded" }, { status: 400 });
    }

    const listingPhotoPaths = [];
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    for (const file of files) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const filePath = path.join(uploadDir, file.name);
      fs.writeFileSync(filePath, buffer);
      
      // Store path as 'uploads/filename' which resolves at '/uploads/filename' on frontend
      listingPhotoPaths.push(`uploads/${file.name}`);
    }

    const newListing = new Listing({
      creator,
      category,
      type,
      streetAddress,
      aptSuite,
      city,
      province,
      country,
      guestCount,
      bedroomCount,
      bedCount,
      bathroomCount,
      amenities,
      listingPhotoPaths,
      title,
      description,
      highlight,
      highlightDesc,
      price,
    });

    await newListing.save();

    return NextResponse.json(newListing, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: "Failed to create Listing", error: err.message }, { status: 409 });
  }
}
