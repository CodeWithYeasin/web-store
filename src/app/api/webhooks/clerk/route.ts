"use server";

import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { type, data } = body;

    if (type === "user.created" || type === "user.updated") {
      await dbConnect();

      const userData = {
        clerkId: data.id,
        name: data.first_name
          ? `${data.first_name} ${data.last_name || ""}`
          : data.username || "User",
        email: data.email_addresses[0]?.email_address,
        phone: data.phone_numbers[0]?.phone_number,
        avatar: data.image_url,
        role: "CUSTOMER",
        provider: data.providers?.[0] || "clerk",
      };

      await User.findOneAndUpdate(
        { clerkId: data.id },
        userData,
        { upsert: true, new: true }
      );

      return NextResponse.json({ success: true });
    }

    if (type === "user.deleted") {
      await dbConnect();
      await User.deleteOne({ clerkId: data.id });
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json({ error: "Webhook failed" }, { status: 500 });
  }
}