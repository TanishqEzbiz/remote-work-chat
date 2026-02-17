import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/mongodb";
import User from "../models/User";
import bcrypt from "bcryptjs";
import path from "path";
import fs from "fs";

export async function POST(req) {
  try {
    const formData = await req.formData();

    const name = formData.get("name");
    const email = formData.get("email");
    const password = formData.get("password");
    const photo = formData.get("photo");

    if (!name || !email || !password) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    await connectDB();

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { message: "User already exists" },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    let photoPath = "";

    // IMAGE SAVE FIX
    if (photo && photo.size > 0) {
      const bytes = await photo.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const uploadDir = path.join(process.cwd(), "public/uploads");

      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      const fileName = Date.now() + "-" + photo.name.replace(/\s/g, "");
      const filePath = path.join(uploadDir, fileName);

      fs.writeFileSync(filePath, buffer);

      photoPath = `/uploads/${fileName}`;
    }

    await User.create({
      name,
      email,
      password: hashedPassword,
      photo: photoPath,
    });

    return NextResponse.json({
      message: "User registered successfully",
    });

  } catch (error) {
    console.error("REGISTER ERROR:", error);
    return NextResponse.json(
      { message: "Server Error" },
      { status: 500 }
    );
  }
}