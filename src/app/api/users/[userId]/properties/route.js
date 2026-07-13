import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import Listing from "@/lib/models/Listing";

export async function GET(req, { params }) {
  try {
    await connectToDatabase();
    const resolvedParams = await params;
    const { userId } = resolvedParams;

    const properties = await Listing.find({ creator: userId }).populate("creator");
    return NextResponse.json(properties, { status: 202 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: "Cannot find properties!", error: err.message }, { status: 404 });
  }
}
