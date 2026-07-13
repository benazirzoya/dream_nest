import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectToDatabase from "@/lib/db";
import User from "@/lib/models/User";
import fs from "fs";
import path from "path";

export async function POST(req) {
  try {
    await connectToDatabase();
    const formData = await req.formData();
    const firstName = formData.get("firstName");
    const lastName = formData.get("lastName");
    const email = formData.get("email");
    const password = formData.get("password");
    const file = formData.get("profileImage");

    if (!file) {
      return NextResponse.json({ message: "No profile image uploaded" }, { status: 400 });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ message: "User already exists!" }, { status: 409 });
    }

    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(password, salt);

    // Save profile image file locally
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    const filePath = path.join(uploadDir, file.name);
    fs.writeFileSync(filePath, buffer);

    const profileImagePath = `uploads/${file.name}`;

    const newUser = new User({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      profileImagePath,
    });

    await newUser.save();

    return NextResponse.json({ message: "User registered successfully!", user: newUser }, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: "Registration failed!", error: err.message }, { status: 500 });
  }
}
