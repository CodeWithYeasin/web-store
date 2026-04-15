"use server";

import dbConnect from "@/lib/mongodb";
import User from "@/models/User";

export async function getAllUsers() {
  await dbConnect();
  const users = await User.find().sort({ createdAt: -1 }).lean();

  return {
    users: users.map((user) => ({
      ...user,
      _id: user._id.toString(),
    })),
  };
}

export async function updateUserRole(userId: string, role: string) {
  await dbConnect();
  await User.findByIdAndUpdate(userId, { role });
  return { success: true };
}