import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import User from "@/lib/models/User";
import Listing from "@/lib/models/Listing";

export async function PATCH(req, { params }) {
  try {
    await connectToDatabase();
    const resolvedParams = await params;
    const { userId, listingId } = resolvedParams;

    const user = await User.findById(userId);
    if (!user) {
      return NextResponse.json({ message: "User not found!" }, { status: 404 });
    }

    const listing = await Listing.findById(listingId).populate("creator");
    if (!listing) {
      return NextResponse.json({ message: "Listing not found!" }, { status: 404 });
    }

    // Check if listing is already in wishlist
    const favoriteListingIndex = user.wishList.findIndex(
      (item) => item.toString() === listingId || (item._id && item._id.toString() === listingId)
    );

    if (favoriteListingIndex !== -1) {
      // Remove it
      user.wishList.splice(favoriteListingIndex, 1);
      await user.save();
      // Repopulate user wishlist to send back full details if necessary (the old route returned the wishlist directly)
      // Since wishlist array is stored as mixed/objects in the old DB, let's fetch full listings
      const updatedUser = await User.findById(userId).populate("wishList");
      return NextResponse.json(
        { message: "Listing is removed from wish list", wishList: updatedUser.wishList },
        { status: 200 }
      );
    } else {
      // Add it
      user.wishList.push(listing);
      await user.save();
      const updatedUser = await User.findById(userId).populate("wishList");
      return NextResponse.json(
        { message: "Listing is added to wish list", wishList: updatedUser.wishList },
        { status: 200 }
      );
    }
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: err.message }, { status: 404 });
  }
}
