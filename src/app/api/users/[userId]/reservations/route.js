import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import Booking from "@/lib/models/Booking";
import "@/lib/models/User";
import "@/lib/models/Listing";

export async function GET(req, { params }) {
  try {
    await connectToDatabase();
    const resolvedParams = await params;
    const { userId } = resolvedParams;

    const reservations = await Booking.find({ hostId: userId }).populate("customerId hostId listingId");
    return NextResponse.json(reservations, { status: 202 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: "Cannot find reservations!", error: err.message }, { status: 404 });
  }
}
