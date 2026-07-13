import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import Listing from "@/lib/models/Listing";

export async function GET(req, { params }) {
  try {
    await connectToDatabase();
    const resolvedParams = await params;
    const { id } = resolvedParams;

    const listing = await Listing.findById(id).populate("creator");
    if (!listing) {
      return NextResponse.json({ message: "Listing not found!" }, { status: 404 });
    }

    return NextResponse.json(listing, { status: 202 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: "Listing cannot be found!", error: err.message }, { status: 404 });
  }
}
