import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import Booking from "@/lib/models/Booking";

export async function POST(req) {
  try {
    await connectToDatabase();
    const { customerId, hostId, listingId, startDate, endDate, totalPrice } = await req.json();

    const newBooking = new Booking({
      customerId,
      hostId,
      listingId,
      startDate,
      endDate,
      totalPrice,
    });

    await newBooking.save();
    return NextResponse.json(newBooking, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: "Failed to create a new Booking!", error: err.message }, { status: 400 });
  }
}
