import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import Listing from "@/lib/models/Listing";

export async function GET(req, { params }) {
  try {
    await connectToDatabase();
    const resolvedParams = await params;
    const { search } = resolvedParams;

    let listings = [];

    if (search === "all") {
      listings = await Listing.find().populate("creator");
    } else {
      listings = await Listing.find({
        $or: [
          { category: { $regex: search, $options: "i" } },
          { title: { $regex: search, $options: "i" } },
          { city: { $regex: search, $options: "i" } },
          { province: { $regex: search, $options: "i" } },
          { country: { $regex: search, $options: "i" } },
        ],
      }).populate("creator");
    }

    return NextResponse.json(listings, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: "Failed to search listings", error: err.message }, { status: 404 });
  }
}
