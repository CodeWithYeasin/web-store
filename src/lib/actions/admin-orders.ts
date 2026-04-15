"use server";

import dbConnect from "@/lib/mongodb";
import Order from "@/models/Order";

export async function getAllOrders() {
  await dbConnect();
  const orders = await Order.find().sort({ createdAt: -1 }).lean();

  return {
    orders: orders.map((order) => ({
      ...order,
      _id: order._id.toString(),
    })),
  };
}

export async function updateOrderStatus(orderId: string, status: string) {
  await dbConnect();
  await Order.findByIdAndUpdate(orderId, { status });
  return { success: true };
}