import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/mongodb";
import User from "../models/User";

export async function POST(req) {
  const { email, task, status } = await req.json();

  if (!email) {
    return NextResponse.json(
      { message: "Email required" },
      { status: 400 }
    );
  }

  await connectDB();

  let updateFields = {
    updatedAt: new Date(),
  };

  if (task !== undefined) {
    updateFields.task = task;
  }

  if (status !== undefined) {
    updateFields.status = status;
  }

  await User.updateOne(
    { email },
    { $set: updateFields }
  );

  return NextResponse.json({
    message: "Updated successfully",
  });
}