"use server";

import dbConnect from "@/lib/mongodb";
import Product from "@/models/Product";
import Inventory from "@/models/Inventory";
import mongoose from "mongoose";

export async function getFeaturedProducts() {
  await dbConnect();
  const products = await Product.find({ isFeatured: true, isActive: true })
    .limit(8)
    .lean();

  const productIds = products.map((p) => p._id);
  const inventories = await Inventory.find({
    productId: { $in: productIds },
  }).lean();

  const inventoryMap = new Map(
    inventories.map((i) => [i.productId.toString(), i])
  );

  return products.map((product) => ({
    ...product,
    _id: product._id.toString(),
    inventory: inventoryMap.get(product._id.toString()),
  }));
}

export async function getAllProducts(options?: {
  category?: string;
  search?: string;
  page?: number;
  limit?: number;
}) {
  await dbConnect();
  const { category, search, page = 1, limit = 12 } = options || {};

  const query: Record<string, unknown> = { isActive: true };

  if (category) {
    query.category = category;
  }

  if (search) {
    query.$or = [
      { title: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
    ];
  }

  const skip = (page - 1) * limit;

  const [products, total] = await Promise.all([
    Product.find(query).skip(skip).limit(limit).lean(),
    Product.countDocuments(query),
  ]);

  const productIds = products.map((p) => p._id);
  const inventories = await Inventory.find({
    productId: { $in: productIds },
  }).lean();

  const inventoryMap = new Map(
    inventories.map((i) => [i.productId.toString(), i])
  );

  return {
    products: products.map((product) => ({
      ...product,
      _id: product._id.toString(),
      inventory: inventoryMap.get(product._id.toString()),
    })),
    total,
    page,
    totalPages: Math.ceil(total / limit),
  };
}

export async function getProductById(id: string) {
  await dbConnect();
  const product = await Product.findById(id).lean();

  if (!product) return null;

  const inventory = await Inventory.findOne({
    productId: new mongoose.Types.ObjectId(id),
  }).lean();

  return {
    ...product,
    _id: product._id.toString(),
    inventory,
  };
}

export async function getCategories() {
  await dbConnect();
  const categories = await Product.distinct("category").lean();
  return categories;
}