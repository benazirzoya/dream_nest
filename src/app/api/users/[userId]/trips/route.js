import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import Booking from "@/lib/models/Booking";
import "@/lib/models/User"; // Ensure models are registered for populate
import "@/lib/models/Listing";

export async function GET(req, { params }) {
  try {
    await connectToDatabase();
    const resolvedParams = await params;
    const { userId } = resolvedParams;

    const trips = await Booking.find({ customerId: userId }).populate("customerId hostId listingId");
    return NextResponse.json(trips, { status: 202 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: "Cannot find trips!", error: err.message }, { status: 404 });
  }
}
