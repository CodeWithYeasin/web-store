"use server";

import dbConnect from "@/lib/mongodb";
import Product from "@/models/Product";
import Order from "@/models/Order";
import Inventory from "@/models/Inventory";

export async function getDashboardStats() {
  await dbConnect();

  const [
    totalProducts,
    totalOrders,
    revenue,
    lowStockProducts,
    recentOrders,
  ] = await Promise.all([
    Product.countDocuments({ isActive: true }),
    Order.countDocuments(),
    Order.aggregate([
      { $group: { _id: null, total: { $sum: "$totalAmount" } } },
    ]),
    Inventory.find({ $expr: { $lte: ["$currentStock", "$lowStockThreshold"] } })
      .populate("productId")
      .lean(),
    Order.find().sort({ createdAt: -1 }).limit(5).lean(),
  ]);

  return {
    totalProducts,
    totalOrders,
    revenue: revenue[0]?.total || 0,
    lowStockCount: lowStockProducts.length,
    lowStockProducts: lowStockProducts.map((p: any) => ({
      ...p.productId,
      inventory: p,
      _id: p._id.toString(),
    })),
    recentOrders: recentOrders.map((o: any) => ({
      ...o,
      _id: o._id.toString(),
    })),
  };
}